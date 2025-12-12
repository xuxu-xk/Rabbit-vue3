import { getTopCategoryAPI } from '@/apis/category';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { onBeforeRouteUpdate } from 'vue-router'

export function useCategory(){
    const categoryData = ref({})
    //获取路由参数  route.params.id
    const route = useRoute()

    const getTopCategory = async (id) => {
        const res = await getTopCategoryAPI(id);
        categoryData.value = res.data.result;
    }

    onMounted(()=>getTopCategory(route.params.id))

    // 目标:路由参数变化的时候 可以把分类数据接口重新发送
    onBeforeRouteUpdate((to) => {
    // 存在问题：使用最新的路由参数请求最新的分类数据
        getTopCategory(to.params.id)
    })

    return {
        categoryData
    }
}