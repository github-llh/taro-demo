import {View, Text} from '@tarojs/components'
import {useDidShow} from '@tarojs/taro'
import {tabBarStore} from "@/utils/tabbar-store";

export default function Order() {

	useDidShow(() => {
		// 页面显示时更新TabBar状态
		tabBarStore.setSelected(3)
	})

	return (
		<View className='index'>
			<Text>我是order！</Text>
		</View>
	)
}
