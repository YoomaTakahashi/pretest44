<template>
    <v-app>
        <v-main>
            <v-container>   
                <v-row>
                    <v-col cols="12" md="12">
                        <page-header title="ยืนยันการประเมิน" subtitle="ยืนยันการประเมินโดยการแนบไฟล์ลายเซ็น" icon="mdi-file-document" color="#007fff"></page-header>

                        <v-alert v-if="danger" type="error" class="my-3" density="compact">{{ danger }}</v-alert>

                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" icon="mdi-plus" class="mx-2"></v-avatar>
                                    <div class="text-center text-title-large font-weight-bold">แนบลายเซ็น</div>
                                </div>
                                
                            </v-card-title>
                            <v-card-text>
                                <v-form v-if="!result.signature" class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <!-- <v-col cols="12" md="6">
                                            <v-text-field label="ชื่อเอกสาร" v-model="name_doc" :error-messages="error.name_doc" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col> -->
                                        <v-col cols="12" md="12">
                                            <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" variant="outlined" rounded="lg" accept=".png , .jpg" hint="รองรับเฉพาะไฟล์ PNG และ JPG ขนาดไม่เกิน 10MB" persistent-hint></v-file-input>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <center>
                                                <v-btn class="text-center ma-2" color="primary" type="submit" prepend-icon="mdi-content-save">บันทึก</v-btn>
                                                <v-btn class="text-center ma-2" color="error" @click="reset()" variant="tonal" prepend-icon="mdi-close">ยกเลิก</v-btn>
                                            </center>
                                        </v-col>
                                    </v-row>
                                </v-form>
                                <v-card v-else class="mt-3" rounded="xl" elevation="3">
                                    <div class="d-flex ma-2 align-center">
                                        <v-icon icon="mdi-file-document"></v-icon>
                                        <div class="text-title-large font-weight-bold">ลายเซ็นการประเมิน</div>
                                    </div>
                                    <!-- <v-text-field class="ma-2" v-model="search" variant="outlined" label="ค้นหา"></v-text-field> -->
                                    <v-table hover>
                                        <thead>
                                            <tr>
                                                <th class="text-center">ลำดับ</th>
                                                <th class="text-center">ชื่อเอกสาร</th>
                                                <!-- <th class="text-center">วันที่ออกเอกสาร</th> -->
                                                <th class="text-center">เอกสาร</th>
                                                <!-- <th class="text-center">จัดการ</th> -->
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr >
                                                <td class="text-center">{{ 1 }}</td>
                                                <td class="text-center">{{ result.signature }}</td>
                                                <!-- <td class="text-center">{{ formatDate(items.) }}</td> -->
                                                <!-- <td class="text-center"></td> -->
                                                <td class="text-center">
                                                    <center>
                                                        <v-btn rounded="circle" class="ma-1" size="small" color="info" variant="tonal" icon="mdi-magnify" @click="view(result.signature)"></v-btn>
                                                        <v-btn rounded="circle" class="ma-1" size="small" color="error" variant="tonal" icon="mdi-delete" @click="del()"></v-btn>
                                                    </center>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                            </tr>
                                        </tbody>
                                    </v-table>
                                </v-card>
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
import { api, commit, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const error = ref<Record<string,string>>({})
const file = ref<File | null>(null)
// const search = ref('')
const danger = ref('')
const dataResult = ref([])
const name_doc = ref('')

const reset = ()=>{
    // name_doc.value = ''
    file.value = null
}

const id_eva = useRoute().params.id_eva
const token = import.meta.client ? localStorage.getItem('token'):null

function validate(){
    const maxSize =10*1024*1024
    error.value = {}

    // if(!name_doc.value.trim())error.value.name_doc = 'กรุณากรอกชื่อเอกสาร'
    if(!file.value)error.value.file = 'กรุณากรอกเลือกเอกสาร'
    else if(file.value.size > maxSize)error.value.file = 'ไฟล์มีขนาดเกิน 10MB'
    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    // formdata.append('name_doc',name_doc.value)
    formdata.append('file',file.value!)
    try {
        await axios.post(`${commit}/signature/save/${id_eva}`,formdata,{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ทำรายการสำเร็จ')
        await fetch()
        await reset()
    } catch (err:any) {
        console.error("Error save",err);
        danger.value = err.response?.data?.message || 'จัดการข้อมูลไม่สำเร็จ'
    }
}

const fetch = async()=>{
    try {
        const res = await axios.get(`${commit}/signature/show/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = ref([])


const del = async()=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${commit}/signature/delete/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error delete",error);
        
    }
}

const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const view = (filename:string)=>{
    const url = new URL(`/uploads/signature/${filename}`,api).href
    window.open(url,'_blank')
}

const bg = (status:any)=>{
    if(status === 'n')return 'error'
    if(status === 'y')return 'success'
}

const icon = (status:any)=>{
    if(status === 'n')return 'mdi-close-circle'
    if(status === 'y')return 'mdi-check-circle'
}



onMounted(fetch)
</script>

<style scoped>

</style>