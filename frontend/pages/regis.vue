<template>
    <v-app class="bg-style">
        <v-main class="d-flex align-center">
            <v-container>   
                <v-row justify="center" align="center">
                    <v-col cols="12" md="12">
                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <center><v-img src="/img/logo.png" width="20%" class="mt-3"></v-img></center>
                                <div class="text-center text-title-large font-weight-bold">สมัครสมาชิก</div>
                                <div class="text-center text-body-large font-weight-bold">NTC Evaluation System</div>
                            </v-card-title>
                            <v-card-text>
                                <v-form class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ชื่อ" v-model="form.fname" :error-messages="error.fname" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="นามสกุล" v-model="form.lname" :error-messages="error.lname" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="อีเมล" v-model="form.email" :error-messages="error.email" variant="outlined" rounded="lg" prepend-inner-icon="mdi-email"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ชื่อผู้ใช้งาน" v-model="form.username" :error-messages="error.username" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-circle"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="รหัสผ่าน" v-model="form.password" :error-messages="error.password" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ยืนยันรหัสผ่าน" v-model="conP" :error-messages="error.conP" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock" :append-inner-icon="show2 ? 'mdi-eye':'mdi-eye-off'" :type="show2 ? 'text':'password'" @click:append-inner="show2 = !show2"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-select label="ประเภทสมาชิก" v-model="form.role" :error-messages="error.role" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-select label="รูปภาพสมาชิก" v-model="pic_user" :error-messages="error.pic_user" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-group" accept=".png , .jpg" hint="รองรับเฉพาะไฟล์ PNG และ JPG" persistent-hint></v-select>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <center>
                                                <v-btn class="text-center text-white w-50 ma-2 btn-style" color="error" type="submit" size="large" append-icon="mdi-arrow-right">สมัครสมาชิก</v-btn>
                                            </center>
                                        </v-col>
                                    </v-row>
                                </v-form>
                                <p class="text-center">หากมีบัญชีอยู่แล้ว <nuxt-link to="/" class="text-red-lighten-2">เข้าสู่ระบบ</nuxt-link></p>
                            </v-card-text>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api } from '~/API/base'

definePageMeta({
    layout: false
})
const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const conP = ref('')
const typeR = ['ฝ่ายบุคลากร','ผู้รับการประเมินผล','กรรมการประเมิน']
const show = ref(false)
const show2 = ref(false)
const form = ref({
    fname:'',
    lname:'',
    email:'',
    username:'',
    password:'',
    role:''
})
const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i

function validate(){
    const f= form.value
    error.value = {}

    if(!f.fname.trim())error.value.fname = 'กรุณากรอกชื่อ'
    if(!f.lname.trim())error.value.lname = 'กรุณากรอกนามสกุล'
    if(!f.role.trim())error.value.role = 'กรุณาเลือกประเภทสมาชิก'
    if(!f.email.trim())error.value.email = 'กรุณากรอกอีเมล'
    else if(!emailRegex.test(f.email.trim()))error.value.email = 'กรุณากรอกอีเมลให้ถูกต้อง'

    if(!f.username.trim())error.value.username = 'กรุณากรอกชื่อผู้ใช้'
    else if(f.username.trim().length < 4)error.value.username = 'ชื่อผู้ใช้ต้องยาวอย่างน้อย 4 ตัวอักษร'

    if(!f.password.trim())error.value.password = 'กรุณากรอกรหัสผ่าน'
    else if(f.password.trim().length < 6)error.value.password = 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'

    if(!conP.value.trim())error.value.conP = 'กรุณายืนยันรหัสผ่าน'
    else if(f.password.trim() !== conP.value.trim())error.value.conP = 'รหัสผ่านไม่ตรงกัน'

    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('pic_user',pic_user.value!)
    formdata.append('form',JSON.stringify(form.value))
    try {
        await axios.post(`${api}/auth/regis`,formdata)
        alert('ทำรายการสำเร็จ')
        navigateTo('/',{replace:true})
    } catch (error) {
        console.error("Error regis",error);
        
    }
}
</script>

<style scoped>
.bg-style{
    background: linear-gradient(135deg,white 0%,rgb(255, 220, 221) 30%,rgb(199, 237, 255) 70% );
}

.btn-style{
    background: linear-gradient(135deg,rgb(255, 75, 84) 30%,rgb(255, 89, 125) 70% );
}

.btn-style:hover{
    background: linear-gradient(135deg,rgb(255, 75, 84) 30%,rgb(255, 89, 125) 70% );
    box-shadow: 0px 3px 10px 3px pink;
}

.btn-style:active{
    background: linear-gradient(135deg,rgb(255, 75, 84) 30%,rgb(255, 89, 125) 70% );
    transform: scale(0.90);
}

.logo-float{
    animation: float 2s linear infinite;
}

.logo-box{
    position: relative;
    display: flex;
    width: 195px;
    height: 195px;
    justify-content: center;
    align-items: center;
}

.logo-ring{
    position: absolute;
    inset: 0;
    border: 3px solid transparent;
    border-bottom-color: rgb(255, 55, 55);
    border-top-color: rgb(101, 186, 255);
    border-radius: 50%;
    animation: spin 2s linear infinite;
}

.shake{
    animation: shake 0.3s ease-in-out ;
}

.blink{
    animation: blink 1s linear infinite;
}

@keyframes float {
    50% {transform: translateY(-6px);}
    50% {transform: translateY(6px);}
}

@keyframes shake {
    50% {transform: translateX(-6px);}
    50% {transform: translateX(6px);}
}

@keyframes spin {
    to {transform: rotate(360deg);}
}

@keyframes blink {
    to {opacity: 0.2;}
}
</style>