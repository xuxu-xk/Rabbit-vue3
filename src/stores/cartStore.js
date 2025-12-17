// 封装购物车模块
import { ElMessage } from 'element-plus'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from './userStore'
import { findNewCartListAPI,delCartAPI,insertCartAPI } from '@/apis/cart'

export const useCartStore = defineStore('cart', () => {
  // 获取用户登录状态
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.userInfo.token)

  // 1. 定义state - cartList
  const cartList = ref([])

  // 购物车中商品数量
  const cartCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0)) 

  // 购物车中商品总价
  const cartAllPrice = computed(() => cartList.value.reduce((a, c) => a + c.count*c.price, 0)) 

  // 选中的商品数量
  const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))

  // 选中的商品总价
  const selectedAllPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count*c.price, 0)) //.toFixed(2)

  // 商品是否全部选中
  const isAll = computed(() => cartList.value.every((item) => item.selected)) 

  // 获取最新购物车列表action
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.data.result
  }

  // 2. 定义action - addCart
  const addCart = async (goods) => {
    if(isLogin.value){
      // 登录之后的加入购车逻辑
      await insertCartAPI({ skuId : goods.skuId , count : goods.count })
      updateNewList()
      ElMessage.success("商品添加成功！")
    }
    else{
      // 添加购物车操作
      // 已添加过 - count + 1
      // 没有添加过 - 直接push
      // 思路：通过匹配传递过来的商品对象中的skuId能不能在cartList中找到，找到了就是添加过
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        // 找到了
        item.count++
      } else {
        // 没找到
        cartList.value.push(goods)
      }
      ElMessage.success("商品添加成功！")
    }
  }

  // 删除购物车数据
  const delCart = async (skuId) =>{
    if(isLogin.value){
      // 调用接口实现接口购物车中的删除功能
      await delCartAPI([skuId])
      updateNewList()
    }
    else{
      const idx = cartList.value.findIndex((item) => skuId === item.skuId)
      cartList.value.splice(idx, 1)
    }
  }

  // 清除购物车数据
  const clearCart = () => {
    cartList.value = []
  }

  // 单选功能
  const singtonCheck = (skuId,selected) =>{
    cartList.value.find(item => skuId === item.skuId).selected = selected
  }

  // 全选功能
  const allCheck = (selected) => {
    cartList.value.forEach(item => item.selected = selected)
  }

  return {
    cartList,
    cartCount,
    cartAllPrice,
    selectedCount,
    selectedAllPrice,
    isAll,
    addCart,
    clearCart,
    delCart,
    singtonCheck,
    allCheck,
    updateNewList
  }
}, {
  persist: true,
})