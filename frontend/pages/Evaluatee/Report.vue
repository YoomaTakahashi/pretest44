<template>
    <v-container class="print-full">
        <PageHeader title="รายงานผลการประเมิน" subtitle="ผลการประเมินและลายเซ็นของกรรมการประเมิน" icon="mdi-file-document-multiple" color="#7d0c14"></PageHeader>

        <v-form v-if="user.status_eva === 3">

            <v-card elevation="5" rounded="xl" v-for="(topic,t) in topics" :key="topic.id_topic" class="mt-4" >
                <v-card-title class="py-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-table hover>
                    <thead>
                        <tr>
                            <th class="text-center">ตัวชี้วัด</th>
                            <th class="text-center">รายละเอียดตัวชี้วัด</th>
                            <th class="text-center">น้ำหนักคะแนน</th>
                            <th class="text-center">คะแนนเต็ม</th>
                            <th class="text-center">คะแนนที่ได้</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate">
                            <td class="text-center">{{ indicate.name_indicate }}</td>
                            <td class="text-center">{{ indicate.detail_indicate }}</td>
                            <td class="text-center">{{ indicate.point_indicate }}</td>
                            <td class="text-center">{{ indicate.point_indicate*4 }}</td>
                            <td class="text-center">{{ averge(indicate.id_indicate) }}</td>
                        </tr>
                    </tbody>
                </v-table>
            </v-card>

            <div class="text-end mt-4">
                <!-- <v-btn  color="#7d0c14" prepend-icon="mdi-content-save" type="submit">บันทึกคะแนน</v-btn> -->
                <v-alert variant="flat" color="green" rounded="lg"><v-icon icon="mdi-trophy"/>คะแนนรวม : {{ ((user.total_commit)/3).toFixed(2) }}คะแนน</v-alert>
            </div>

            <v-card elevation="4" rounded="xl" class="mt-3">
                <div class="text-title-medium font-weight-bold mb-4 ms-3">ลายเซ็นกรรมการ</div>
                <v-row>
                    <v-col cols="12" md="4" v-for="commit in commits" :key="commit.id_commit" class="text-center">
                        <v-img v-if="commit.signature" :src="`http://localhost:3001/uploads/signature/${commit.signature}`" height="80" class="mb-2"></v-img>
                        <div v-else class="text-medium-emphasis py-6">รอ{{ commit.level_commit }}</div>
                        <v-divider class="mb-2"></v-divider>
                        <div>{{ commit.fname }} {{ commit.lname }}</div>
                        <div class="text-medium-emphasis">{{ commit.level_commit }}</div>
                    </v-col>
                </v-row>
            </v-card>

            <div class="text-center mt-6 no-p">
                <v-btn  color="warning" prepend-icon="mdi-content-save" @click="print()">พิมพ์</v-btn>
            </div>
        </v-form>
        <v-alert v-else-if="user.status_eva === 2" rounded="lg" type="warning" variant="tonal" color="warning">รอกรรมการดำเนินการ</v-alert>
        <v-alert v-else-if="user.status_eva === 1" rounded="lg" type="warning" variant="tonal" color="warning">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert v-else rounded="lg" type="error">ยังไม่มีแบบประเมิน</v-alert>
        <!-- <div class="text-center mt-4" v-if="user.status_eva === 2 || user.status_eva === 3">
            <v-btn  color="grey" variant="outlined" prepend-icon="mdi-arrow-left" to="/Evaluatee/Check_score">ย้อนกลับ</v-btn>
        </div> -->
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { api, eva } from '~/API/base';

const user = ref<any>({})
const topics = ref<any>([])
const scores = ref<any>([])
const commits = ref<any>([])

const averge = (id:number)=>{
    const s = scores.value[id] || []
    return (((s.a ?? 0)+(s.b ?? 0)+(s.c ?? 0)))
}

const print = ()=>{
    window.print()
}
const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${eva}/selfeva/user`,{headers:{Authorization:`Bearer ${token}`}})
        user.value = res.data
        const res2 = await axios.get(`${eva}/selfeva/topic`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value = res2.data
        const res3 = await axios.get(`${eva}/score_commit/commit`,{headers:{Authorization:`Bearer ${token}`}})
        commits.value = res3.data
        const res4 = await axios.get(`${eva}/score_commit/scores`,{headers:{Authorization:`Bearer ${token}`}})
        scores.value = res4.data
    } catch (error) {
        console.error('Error get',error)
    }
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

@media print {
    td,th,.v-icon,.v-card-title,.v-alert,.v-card {
        border: 1px solid black !important;
        color: black !important;
    }
}

</style>