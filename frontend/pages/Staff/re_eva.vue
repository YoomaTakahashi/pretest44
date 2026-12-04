<template>
    <v-app>
        <v-main>
            <v-container class="print-full">   
                <v-row>
                    <v-col cols="12" md="12">
                        <page-header title="รายงานผู้รับการประเมิน" subtitle="ออกเอกสารรายงานชื่อผู้รับการประเมิน" icon="mdi-account-school"></page-header>

                        
                        <v-card class="mt-3" rounded="xl" elevation="3">
                            <div class="d-flex ma-2 align-center">
                                <v-icon icon="mdi-account-school"></v-icon>
                                <div class="text-title-large font-weight-bold">ผู้รับการประเมินผล</div>
                            </div>
                            <v-table hover>
                                <thead>
                                    <tr>
                                        <th class="text-center">ลำดับ</th>
                                        <th class="text-center">ชื่อ-สกุล</th>
                                        <th class="text-center">อีเมล</th>
                                        <th class="text-center">ชื่อผู้ใช้งาน</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(items,index) in result" :key="items.id_member">
                                        <td class="text-center">{{ index+1 }}</td>
                                        <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                                        <td class="text-center">{{ items.email }}</td>
                                        <td class="text-center">{{ items.username }}</td>
                                    </tr>
                                    <tr>
                                        <td class="text-center text-body-medium text-medium-emphasis" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                    </tr>
                                </tbody>
                            </v-table>

                            <v-card class="ma-4 pa-5 text-end" color="info"><v-icon icon="mdi-account-school"></v-icon> ผู้รับการประเมินทั้งหมด {{ result.length }} คน</v-card>
                        </v-card>
                        <div class="text-center no-p mt-4">
                            <v-btn color="warning" class="ma-2" variant="tonal" prepend-icon="mdi-printer" @click="print()">พิมพ์</v-btn>
                            <v-btn color="grey" class="ma-2"  variant="outlined" prepend-icon="mdi-arrow-left" to="/Staff/report">ย้อนกลับ</v-btn>
                        </div>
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
const show = ref(false)
const form = ref({
    id_member:null,
    fname:'',
    lname:'',
    email:'',
    username:'',
    password:'',
})
const reset = ()=>{
    form.value = {
        id_member:null,
        fname:'',
        lname:'',
        email:'',
        username:'',
        password:'',
    }
    danger.value = ''
}
const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i
const token = import.meta.client ? localStorage.getItem('token'):null


const fetch = async()=>{
    try {
        const res = await axios.get(`${staff}/member/showE`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const print = ()=>{
    window.print()
}

onMounted(fetch)
</script>

<style>
@media print{
    .v-main:has(.print-full){
        padding: 0 !important;
    }

    .v-main:has(.print-full) > .v-container{
        padding: 0 !important;
    }

    .print-full{
        max-width: none !important;
        padding: 0 !important;
    }

    .print-full .v-card{
        width: 100% !important;
        box-shadow: none !important;
        border-radius: 0 !important;
    }

    .print-full .v-table{
        width: 100% !important;
    }
}


</style>

<style scoped>
@media print {
    .v-app-bar,.v-btn,.no-p{
        display: none !important;
        margin: 0 !important;
        margin-top: 0 !important;
        padding: 0 !important;
        width: 0 !important;
    }
}
</style>