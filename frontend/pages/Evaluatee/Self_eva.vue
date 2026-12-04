<template>
    <v-container>
        <PageHeader title="แบบประเมินตนเอง" subtitle="ใส่คะแนนประเมิน 1-4 และ แนบไฟล์การประเมิน" icon="mdi-clipboard-edit" color="#7d0c14"></PageHeader>

        <v-form v-if="user.status_eva === 1" @submit.prevent="saveScore">
            <v-card elevation="5" rounded="xl" class="pa-4">
                <v-list-item :title="`${user.fname}-${user.lanme}`" :subtitle="`รอบที่${user.round_sys} ปี ${user.year_sys}`" prepend-icon="mdi-accout-circle"> </v-list-item>
            </v-card>

            <v-card elevation="5" rounded="xl" v-for="(topic,t) in topics" :key="topic.id_topic" >
                
            </v-card>
        </v-form>
    </v-container>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>