<template>
    <v-container>
        <PageHeader title="ตรวจสอบคะแนนการประเมิน" subtitle="คะแนนการประเมินของผู้รับและกรรมการ" icon="mdi-magnify" color="#7d0c14"></PageHeader>

        <v-row>
            <v-col cols="12" md="6" v-for="m in menus" :key="m.title">
                <v-card :to="m.to" elevation="4" rounded="xl" class="pa-5">
                    <div class="d-flex align-center">
                        <v-avatar :color="m.color" size="56" >
                            <v-icon :icon="m.icon" color="white" size="32"></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-title-large font-weight-bold">{{ m.title }}</div>
                            <div class="text-body-medium text-medium-emphasis">{{ m.detail }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
const menus = [
    {title:'ผลการประเมินผู้รับการประเมิน',detail:'ผลการประเมินของผู้รับการประเมิน',icon:'mdi-account-school',color:'green',to:'/Evaluatee/Score_member'},
    {title:'ผลการประเมินกรรมการประเมิน',detail:'ผลการประเมินของกรรมการ',icon:'mdi-account-star',color:'blue',to:'/Evaluatee/Score_commit'},
]
</script>

<style scoped>

</style>