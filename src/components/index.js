//把components中的所有组件都进行全局化注册
//通过插件的方式
import ImageView from '@/components/imageView/index.vue'
import XtxSku from '@/components/XtxSku/index.vue'

export const componentPlugin = {
    install(app){
        app.component('XtxImageView',ImageView)
        app.component('XtxSku',XtxSku)
    }
}

// 插件的第二种写法
// export function componentPlugin(app){
//     app.componemt('XtxImageView',ImageView)
//     app.componemt('XtxSku',XtxSku)
// }