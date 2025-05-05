import {useMemo} from 'react'
import {View, Text} from '@tarojs/components'
import Taro, {useDidShow} from '@tarojs/taro'

import type CustomTabBar from '@/custom-tab-bar'

export default function Cookbook() {
  const page = useMemo(() => Taro.getCurrentInstance().page, [])

  useDidShow(() => {
    const tabbar = Taro.getTabBar<CustomTabBar>(page)
    tabbar?.setSelected(1)
  })

  return (
    <View className='index'>
      <Text>我是cookbook！</Text>
    </View>
  )
}
