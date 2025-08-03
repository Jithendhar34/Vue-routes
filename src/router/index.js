import { createRouter,createWebHistory } from "vue-router";
import Articles from "@/components/articles/article.vue";
import Contact from '@/components/contact/index.vue';
import Home from '@/components/home.vue'




const router = createRouter({
    history:createWebHistory(),
    routes:[
        {path:'/',component:Home},
        {path:'/articles', component:Articles},
        {path:'/contact', component:Contact},

    ]
})

export default router;