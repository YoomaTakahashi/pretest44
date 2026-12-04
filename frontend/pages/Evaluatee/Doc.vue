<template>
    <v-app>
        <v-main>
            <v-container>   
                <v-row>
                    <v-col cols="12" md="12">
                        <page-header title="คู่มือการประเมิน" subtitle="คู่มือการประเมิน" icon="mdi-file-document" color="#7d0c14"></page-header>
                        <v-card class="mt-3" rounded="xl" elevation="3">
                            <div class="d-flex ma-2 align-center">
                                <v-icon icon="mdi-file-document"></v-icon>
                                <div class="text-title-large font-weight-bold">คู่มือการประเมิน</div>
                            </div>
                            <!-- <v-text-field class="ma-2" v-model="search" variant="outlined" label="ค้นหา"></v-text-field> -->
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">ชื่อเอกสาร</th>
                                        <th class="text-center">วันที่ออกเอกสาร</th>
                                        <th class="text-center">เอกสาร</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_doc">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.name_doc }}</td>
                                        <td class="text-center">{{ formatDate(items.day_doc) }}</td>
                                        <td class="text-center"><v-btn rounded="circle" class="ma-1" size="small" color="info" variant="tonal" icon="mdi-magnify" @click="view(items.file)"></v-btn></td>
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



const token = import.meta.client ? localStorage.getItem('token'):null




const fetch = async()=>{
    try {
        const res = await axios.get(`${api}/docnoe/show`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = ref([])





const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const view = (filename:string)=>{
    const url = new URL(`/uploads/document/${filename}`,api).href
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