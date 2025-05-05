import {useMemo} from 'react'
import {View, Text} from '@tarojs/components'
import Taro, {useDidShow} from '@tarojs/taro'

import type CustomTabBar from '@/custom-tab-bar'

export default function Message() {
  const page = useMemo(() => Taro.getCurrentInstance().page, [])

  useDidShow(() => {
    console.log("===========cart")
    const tabbar = Taro.getTabBar<CustomTabBar>(page)
    tabbar?.setSelected(2)
  })

  return (
    <View className='index'>
      <Text>我是message！</Text>
    </View>
  )
}
