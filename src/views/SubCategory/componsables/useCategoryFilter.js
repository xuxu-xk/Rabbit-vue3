import { getCategoryFilterAPI } from '@/apis/category';
import { onMounted, ref } from 'vue';

export function useCategoryFilter(id){
    const categoryData = ref({})

    // 获取分类页面数据
    const getCategoryFilter = async () =>{
        const res = await getCategoryFilterAPI(id)
        categoryData.value = res.data.result
    }

    onMounted(()=>getCategoryFilter())

    return {
        categoryData
    }
}