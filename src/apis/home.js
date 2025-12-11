import httpIntance from '@/utils/http';

//获取banner

export function getBannerAPI(){
    return httpIntance({
        url:'/home/banner'
    })
}