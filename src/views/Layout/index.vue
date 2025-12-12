<script setup>
    import LayoutNav from '@/views/Layout/components/LayoutNav.vue';
    import LayoutHeader from '@/views/Layout/components/LayoutHeader.vue';
    import LayoutFotter from '@/views/Layout/components/LayoutFotter.vue';
    import LayoutFixed from '@/views/Layout/components/LayoutFixed.vue';

    import { useCategoryStore } from '@/stores/category';
    import { onMounted } from 'vue';

    const categoryStore = useCategoryStore()

    onMounted(() => {
        categoryStore.getCategory()
    })
</script>

<template>
    <LayoutFixed />
    <LayoutNav />
    <LayoutHeader />

    <!-- 添加key 破坏复用机制 强制销毁重建 -->
    <!-- <RouterView :key="$route.fullPath" /> -->
     <!-- 二级路由
      
     -->
    <RouterView />
    <LayoutFotter />
</template>