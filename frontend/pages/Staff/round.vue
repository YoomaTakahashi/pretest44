<template>
    <v-app>
        <v-main>
            <v-container>   
                <v-row>
                    <v-col cols="12" md="12">
                        <page-header title="จัดการรอบการประเมิน" subtitle="จัดการข้อมูลรอบการประเมิน" icon="mdi-clock-edit"></page-header>

                        <v-alert v-if="danger" variant="tonal" type="error" class="my-3" density="compact">{{ danger }}</v-alert>

                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" :icon="form.id_sys ? 'mdi-pencil':'mdi-plus'" class="mx-2"></v-avatar>
                                    <div class="text-center text-title-large font-weight-bold">{{form.id_sys ? 'แก้ไขรอบการประเมิน':'เพิ่มรอบการประเมิน'}}</div>
                                </div>
                                
                            </v-card-title>
                            <v-card-text>
                                <v-form class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="วันที่เปิดรอบการประเมิน" v-model="form.day_open" :error-messages="error.day_open" variant="outlined" rounded="lg" type="date"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="วันที่ปิดรอบการประเมิน" v-model="form.day_out" :error-messages="error.day_out" variant="outlined" rounded="lg" type="date"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="รอบการประเมิน" v-model="form.round_sys" :error-messages="error.round_sys" variant="outlined" rounded="lg" type="number"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="6">
                                            <v-text-field label="ปีการประเมิน" v-model="form.year_sys" :error-messages="error.year_sys" variant="outlined" rounded="lg" type="number"></v-text-field>
                                        </v-col>
                                        <v-col cols="12" md="12">
                                            <v-select label="สถานะรอบการประเมิน" v-model="form.status_sys" :error-messages="error.status_sys" variant="outlined" rounded="lg" :items="[{title:'เปิดรอบการประเมิน',value:'y'},{title:'ปิดรอบการประเมิน',value:'n'}]"></v-select>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <center>
                                                <v-btn class="text-center ma-2" color="primary" type="submit" prepend-icon="mdi-content-save">{{form.id_sys ? 'อัปเดต':'บันทึก'}}</v-btn>
                                                <v-btn class="text-center ma-2" color="error" @click="reset()" variant="tonal" prepend-icon="mdi-close">ยกเลิก</v-btn>
                                            </center>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-card-text>
                        </v-card>
                        <v-card class="mt-3" rounded="xl" elevation="3">
                            <div class="d-flex ma-2 align-center">
                                <v-icon icon="mdi-clock-edit"></v-icon>
                                <div class="text-title-large font-weight-bold">รอบการประเมิน</div>
                            </div>
                            <!-- <v-text-field class="ma-2" v-model="search" variant="outlined" label="ค้นหา"></v-text-field> -->
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">วันที่เปิดรอบการประเมิน</th>
                                        <th class="text-center">วันที่ปิดรอบการประเมิน</th>
                                        <th class="text-center">รอบการประเมิน</th>
                                        <th class="text-center">ปีการประเมิน</th>
                                        <th class="text-center">สถานะรอบการประเมิน</th>
                                        <th class="text-center">จัดการ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_sys">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ formatDate(items.day_open) }}</td>
                                        <td class="text-center">{{ formatDate(items.day_out) }}</td>
                                        <td class="text-center">{{ items.round_sys }}</td>
                                        <td class="text-center">{{ items.year_sys }}</td>
                                        <td class="text-center">{{ items.status_sys === 'y' ? 'เปิดรอบการประเมิน' : 'ปิดรอบการประเมิน' }}</td>
                                        <td class="text-center">
                                            <center>
                                                <v-btn rounded="circle" class="ma-1" size="small" color="warning" variant="tonal" icon="mdi-pencil" @click="edit(items)"></v-btn>
                                                <v-btn rounded="circle" class="ma-1" size="small" color="error" variant="tonal" icon="mdi-delete" @click="del(items.id_sys)"></v-btn>
                                            </center>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                    </tr>
                                </tbody>
                            </v-table>
                        </v-card>
                    </v-col> 
                </v-row>
            </v-container>
        </v-main>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const search = ref('')
const danger = ref('')
const result = ref([])

const form = ref({
    id_sys:null,
    day_open:'',
    day_out:'',
    round_sys:'',
    year_sys:'',
    status_sys:''
})
const reset = ()=>{
    form.value = {
        id_sys:null,
        day_open:'',
        day_out:'',
        round_sys:'',
        year_sys:'',
        status_sys:''
    }
}
const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i
const token = import.meta.client ? localStorage.getItem('token'):null

function validate(){
    const f= form.value
    error.value = {}

    if(!f.day_open)error.value.day_open = 'กรุณากรอกวันที่เปิดรอบการประเมิน'
    if(!f.day_out)error.value.day_out = 'กรุณากรอกวันที่ปิดรอบการประเมิน'
    if(!f.year_sys)error.value.year_sys = 'กรุณากรอกปีการประเมิน'
    if(!f.round_sys)error.value.round_sys = 'กรุณากรอกรอบการประเมิน'
    if(!f.status_sys)error.value.status_sys = 'กรุณาเลือกสถานะรอบการประเมิน'
    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const f = form.value
    try {
        f.id_sys
        ? await axios.put(`${staff}/system/update/${f.id_sys}`,f,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/system/save`,f,{headers:{Authorization:`Bearer ${token}`}})
        
        alert('ทำรายการสำเร็จ')
        await fetch()
        await reset()
        danger.value = ''
    } catch (err:any) {
        console.error("Error save",err);
        danger.value = err.response?.data?.message || 'จัดการข้อมูลไม่สำเร็จ'
    }
}

const fetch = async()=>{
    try {
        const res2 = await axios.get(`${staff}/system/show`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res2.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

// const result = computed(()=>{
//     if(!search.value)return dataResult.value
//     const s = search.value.toLowerCase()

//     return dataResult.value.filter((item:any)=>{
//         return(
//             item.name_indicate.toLowerCase().includes(s)
//         )
//     })
// })

const edit = async(item:any)=>{
    form.value = {...item}
}

const del = async(id_sys:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${staff}/system/delete/${id_sys}`,{headers:{Authorization:`Bearer ${token}`}})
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

const bg = (status)=>{
    if(status === 'n')return 'error'
    if(status === 'y')return 'success'
}

const icon = (status)=>{
    if(status === 'n')return 'mdi-close-circle'
    if(status === 'y')return 'mdi-check-circle'
}

onMounted(fetch)
</script>

<style scoped>

</style>