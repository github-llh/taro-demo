import {useMemo} from 'react'
import {View, Text} from '@tarojs/components'
import Taro, {useDidShow} from '@tarojs/taro'

import type CustomTabBar from '@/custom-tab-bar'

export default function Order() {
  const page = useMemo(() => Taro.getCurrentInstance().page, [])

  useDidShow(() => {
    const tabbar = Taro.getTabBar<CustomTabBar>(page)
    tabbar?.setSelected(3)
  })

  return (
    <View className='index'>
      <Text>我是order！</Text>
    </View>
  )
}
