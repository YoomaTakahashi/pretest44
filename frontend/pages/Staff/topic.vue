<template>
    <v-app>
        <v-main>
            <v-container>   
                <v-row>
                    <v-col cols="12" md="12">
                        <page-header title="จัดการหัวข้อการประเมิน" subtitle="จัดการข้อมูลหัวข้อการประเมิน" icon="mdi-format-list-bulleted"></page-header>

                        <v-alert v-if="danger" variant="tonal" type="error" class="my-3" density="compact">{{ danger }}</v-alert>

                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" :icon="form.id_topic ? 'mdi-pencil':'mdi-plus'" class="mx-2"></v-avatar>
                                    <div class="text-center text-title-large font-weight-bold">{{form.id_topic ? 'แก้ไขหัวข้อการประเมิน':'เพิ่มหัวข้อการประเมิน'}}</div>
                                </div>
                                
                            </v-card-title>
                            <v-card-text>
                                <v-form class="mt-3" @submit.prevent="saveMember">
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <v-text-field label="ชื่อหัวข้อการประเมิน" v-model="form.name_topic" :error-messages="error.name_topic" variant="outlined" rounded="lg"></v-text-field>
                                        </v-col>
                                    </v-row>
                                    <v-row>
                                        <v-col cols="12" md="12">
                                            <center>
                                                <v-btn class="text-center ma-2" color="primary" type="submit" prepend-icon="mdi-content-save">{{form.id_topic ? 'อัปเดต':'บันทึก'}}</v-btn>
                                                <v-btn class="text-center ma-2" color="error" @click="reset()" variant="tonal" prepend-icon="mdi-close">ยกเลิก</v-btn>
                                            </center>
                                        </v-col>
                                    </v-row>
                                </v-form>
                            </v-card-text>
                        </v-card>
                        <v-card class="mt-3" rounded="xl" elevation="3">
                            <div class="d-flex ma-2 align-center">
                                <v-icon icon="mdi-format-list-bulleted"></v-icon>
                                <div class="text-title-large font-weight-bold">หัวข้อการประเมิน</div>
                            </div>
                            <v-text-field class="ma-2" v-model="search" variant="outlined" label="ค้นหา"></v-text-field>
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">หัวข้อการประเมิน</th>
                                        <th class="text-center">จัดการ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_topic">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.name_topic }}</td>
                                        <td class="text-center">
                                            <center>
                                                <v-btn rounded="circle" class="ma-1" size="small" color="warning" variant="tonal" icon="mdi-pencil" @click="edit(items)"></v-btn>
                                                <v-btn rounded="circle" class="ma-1" size="small" color="error" variant="tonal" icon="mdi-delete" @click="del(items.id_topic)"></v-btn>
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
const dataResult = ref([])
const show = ref(false)
const form = ref({
    id_topic:null,
    name_topic:''
})
const reset = ()=>{
    form.value = {
        id_topic:null,
        name_topic:''
    }
}
const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i
const token = import.meta.client ? localStorage.getItem('token'):null

function validate(){
    const f= form.value
    error.value = {}

    if(!f.name_topic.trim())error.value.name_topic = 'กรุณากรอกชื่อหัวข้อการประเมิน'
    return Object.keys(error.value).length === 0
}

const saveMember = async()=>{
    if(!validate())return
    const f = form.value
    try {
        f.id_topic
        ? await axios.put(`${staff}/topic/update/${f.id_topic}`,f,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/topic/save`,f,{headers:{Authorization:`Bearer ${token}`}})
        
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
        const res = await axios.get(`${staff}/topic/show`,{headers:{Authorization:`Bearer ${token}`}})
        dataResult.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = computed(()=>{
    if(!search.value)return dataResult.value
    const s = search.value.toLowerCase()

    return dataResult.value.filter((item:any)=>{
        return(
            item.name_topic.toLowerCase().includes(s)
        )
    })
})

const edit = async(item:any)=>{
    form.value = {...item}
}

const del = async(id_topic:number)=>{
    if(!confirm('ต้องการลบข้อมูลชุดนี้ใช่หรือไม่'))return
    try {
        await axios.delete(`${staff}/topic/delete/${id_topic}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error delete",error);
        
    }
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