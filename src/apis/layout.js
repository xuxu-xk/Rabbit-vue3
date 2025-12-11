import httpInstance from "@/utils/http"

export function getCategoryApi(){
    return httpInstance({
        URL:'home/category/head'
    })
}