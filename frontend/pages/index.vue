<template>
    <v-app class="bg-style">
        <v-main class="d-flex align-center">
            <v-container>   
                <v-row justify="center" align="center">
                    <v-col cols="12" md="6">
                        <div>
                            <div class="text-center text-md-start">
                                <div class="logo-box mb-6 mx-auto mx-md-0">
                                    <div class="logo-ring"></div>
                                    <v-sheet elevation="3" rounded="circle" width="150" height="150" class="logo-float d-flex align-center justify-center">
                                        <v-img src="/img/logo.png" width="150" height="150"></v-img>
                                    </v-sheet>
                                </div>
                                <div class="text-title-large font-weight-bold">
                                    <span class="text-blue-grey-darken-3 me-4">ระบบประเมินบุคลากร</span><span class="text-red-lighten-2">NTC Evaluation System</span>
                                </div>
                                <div class="text-body-medium text-medium-emphasis mb-4">วิทยาลัยเทคนิคน่าน</div>

                                <ClientOnly>
                                    <v-chip color="white" size="x-large" variant="elevated" class="mb-6">
                                        <v-icon icon="mdi-circle" color="success" size="15" class="blink mx-1"></v-icon>
                                        <div class="text-title-large font-weight-bold mx-1">{{ time }}</div>
                                        <div class="text-body-medium text-medium-emphasis mx-1">{{ date }}</div>
                                    </v-chip>
                                </ClientOnly>

                                <v-card variant="outlined" color="#647687" rounded="xl" elevation="3" class="bg-white pa-4 d-none d-md-block" >
                                    <v-list bg-color="transparent">
                                        <v-list-item v-for="r in roles" :key="r.title" :title="r.title" :subtitle="r.detail" :prepend-icon="r.icon" class="text-black px-0"></v-list-item>
                                    </v-list>
                                </v-card>
                            </div>
                        </div>
                    </v-col>
                    <v-col cols="12" md="5" sm="8" offset-md="1">
                        <v-card rounded="xl" elevation="3" class="pa-8">
                            <v-chip size="small" variant="tonal" color="info" prepend-icon="mdi-clock-outline" class="mb-3">{{ greeting }}</v-chip>
                            <div class="d-flex align-center">
                                <v-img src="/img/logo.png" max-width="36" height="36"></v-img>
                                <div class="text-title-large font-weight-bold">เข้าสู่ระบบ</div>
                            </div>
                            <div class="text-body-medium text-medium-emphasis">กรุณาเข้าสู่ระบบเพื่อใช้งาน</div>

                            <v-alert class="my-4 shake" v-if="error" type="error" density="compact" variant="tonal">{{ error }}</v-alert>

                            <v-form class="mt-3" @submit.prevent="login">
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-text-field label="ชื่อผู้ใช้งาน" v-model="username"  variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-circle"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-text-field label="รหัสผ่าน" v-model="password"  variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-select label="ประเภทสมาชิก" v-model="role"  variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-checkbox label="จดจำฉัน" v-model="remember" variant="outlined" rounded="lg" density="compact" hide-details></v-checkbox>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center text-white ma-2 btn-style" block color="error" type="submit" size="large" append-icon="mdi-arrow-right">เข้าสู่ระบบ</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                            <p class="text-center">หากไม่มีบัญชี <nuxt-link to="/regis" class="text-red-lighten-2">สมัครสมาชิก</nuxt-link></p>
                        </v-card>
                    </v-col>
                </v-row>
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import auth from '~/API/auth'
import { api } from '~/API/base'

definePageMeta({
    layout: false
})
const error = ref('')
const pic_user = ref<File | null>(null)
const typeR = ['ฝ่ายบุคลากร','ผู้รับการประเมินผล','กรรมการประเมิน']
const show = ref(false)
const remember = ref(false)
const username = ref('')
const password = ref('')
const role = ref('')

const roles = [
    {title:'ฝ่ายบุคลากร',detail:'จัดการการประเมินเช่น รอบการประเมิน และ แบบประเมิน',icon:'mdi-account-tie'},
    {title:'ผู้รับการประเมินผล',detail:'ประเมินตนเองและแนบหลักฐาน พร้อมออกเอกสารการประเมิน',icon:'mdi-account-school'},
    {title:'กรรมการประเมิน',detail:'ประเมินผู้รับการประเมินผล พร้อมแนบลายเซ็น',icon:'mdi-account-star'},
]

const now = ref(new Date())

let timer : any

onMounted(()=>{

    timer = setInterval(()=>(now.value = new Date()),1000)

    const saved = localStorage.getItem('saveUser')

    if(saved){
        username.value = saved
        remember.value = true
    }

})

const time = computed(()=> now.value.toLocaleTimeString('th-TH'))
const date = computed(()=> now.value.toLocaleDateString('th-TH',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))

const greeting = computed(()=>{
    const h = now.value.getHours()

    if(h < 12)return 'สวัสดีตอนเช้า'
    if(h < 17)return 'สวัสดีตอนบ่าย'
    if(h < 20)return 'สวัสดีตอนเย็น'
    return 'สวัสดียามค่ำ'
})

onUnmounted(()=> clearInterval(timer))

const login = async()=>{
    try {
        const res = await auth.login({
            username:username.value,
            password:password.value,
            role:role.value
        })
        localStorage.setItem('token',res.data.token)

        if(remember.value)localStorage.setItem('saveUser',username.value)
        else localStorage.removeItem('saveUser')

        if(res.data.statusPw)localStorage.setItem('statusPw','n')
        else localStorage.removeItem('statusPw')

        if(res.data.statusPw)return navigateTo('/Evaluatee/changePw')
        alert('ทำรายการสำเร็จ')
        const useRole = res.data.role
        if(useRole === 'ฝ่ายบุคลากร')useRouter().push('/Staff')
        if(useRole === 'ผู้รับการประเมินผล')useRouter().push('/Evaluatee')
        if(useRole === 'กรรมการประเมิน')useRouter().push('/Committee')
    } catch (err:any) {
        console.error("Error login",err);
        error.value = err.reponse?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ'
        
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