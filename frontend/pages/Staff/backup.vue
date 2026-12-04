<template>
    <v-app>
        <v-main>
            <v-container>   
                <v-row>
                    <v-col cols="12" md="12">
                        <page-header title="การสำรองข้อมูล" subtitle="สำรองข้อมูลตารางทั้งหมดส่งออกมาเป็นไฟล์ SQL" icon="mdi-database"></page-header>

                        <v-card rounded="xl" elevation="3">
                            <v-card-title>
                                <div class="d-flex align-center">
                                    <v-avatar color="#647687" icon="mdi-database" class="mx-2"></v-avatar>
                                    <div class="text-center text-title-large font-weight-bold">สำรองข้อมูล</div>
                                </div>
                            </v-card-title>
                            <v-card-text>
                                <div class="d-flex align-center">
                                    <span>ตารางทั้งหมด: {{ tables.length }} | เลือกแล้ว: {{ selected.length }}</span>
                                    <v-spacer/>
                                    <v-btn variant="text" color="primary" @click="toggleAll">
                                        {{ allSelect ? 'ล้างการเลือก':'เลือกทั้งหมด' }}
                                    </v-btn>
                                    <v-btn variant="tonal" color="primary" prepend-icon="mdi-refresh" @click="loadTable">โหลดใหม่</v-btn>
                                </div>

                                <v-divider class="my-4"></v-divider>

                                <v-row>
                                    <v-col cols="12" md="6">
                                        <v-checkbox v-for="t in tables" :key="t.name" :label='t.name' :value="t.name" v-model="selected" density="compact" hide-details></v-checkbox>
                                    </v-col>
                                </v-row>

                                <v-divider class="my-4"></v-divider>

                                <v-btn variant="flat" class="text-white" :loading="loading" :disabled="selected.length === 0" append-icon="mdi-download" @click="backUp">สำรองข้อมูล</v-btn>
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
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const tables = ref<{name: string}[]>([])
const selected = ref<string[]>([])

const token = import.meta.client ? localStorage.getItem('token'):null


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


const edit = async(item:any)=>{
    form.value = {...item}
}

onMounted(fetch)
</script>

<style scoped>

</style>