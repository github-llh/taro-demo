import {useMemo} from 'react'
import Taro, {useDidShow} from '@tarojs/taro'
import type CustomTabBar from '@/custom-tab-bar'
import {Button} from "@nutui/nutui-react-taro";
import {Text, View} from "@tarojs/components";

export default function Index() {
  const page = useMemo(() => Taro.getCurrentInstance().page, [])
  console.log("page", page)

  useDidShow(() => {
    const tabbar = Taro.getTabBar<CustomTabBar>(page)
    tabbar?.setSelected(0)
  })

  const onAct = () => {
    const url = "/subPackages/pageC/user/user"
    Taro.navigateTo(({url}))
  }

  return (
    <View className='index'>
      <Text>我是首页！</Text>

      <View>
        <Button type='primary' onClick={onAct}>跳转到独立分包页</Button>
      </View>
    </View>
  )
}
