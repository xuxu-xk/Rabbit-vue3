import httpIntance from '@/utils/http';

//获取banner

export function getBannerAPI(){
    return httpIntance({
        url:'/home/banner'
    })
}

//获取新鲜好物
export function findNewAPI(){
    return httpIntance({
        url:'/home/new'
    });
}