import {Component} from 'react'
import Taro from '@tarojs/taro'
import {CoverView, CoverImage} from '@tarojs/components'

import './index.scss'

export default class Index extends Component {
  state = {
    selected: 0,
    color: '#000000',
    selectedColor: '#DC143C',
    list: [
      {
        pagePath: 'pages/index/index',
        selectedIconPath: '../static/images/tabbar_home_on.png',
        iconPath: '../static/images/tabbar_home.png',
        text: '首页'
      },
      {
        pagePath: 'pages/cookbook/cookbook',
        selectedIconPath: '../static/images/logo.png',
        iconPath: '../static/images/logo.png',
        text: '点单'
      },
      {
        pagePath: 'pages/square/square',
        selectedIconPath: '../static/images/logo.png',
        iconPath: '../static/images/logo.png',
        text: '广场'
      },
      {
        pagePath: 'pages/order/order',
        selectedIconPath: '../static/images/logo.png',
        iconPath: '../static/images/logo.png',
        text: '订单'
      },
      {
        pagePath: 'pages/oneself/oneself',
        selectedIconPath: '../static/images/logo.png',
        iconPath: '../static/images/logo.png',
        text: '我的'
      },
      {
        pagePath: 'pages/videos/videos',
        selectedIconPath: '../static/images/logo.png',
        iconPath: '../static/images/logo.png',
        text: '视频'
      }
    ]
  }

  switchTab(index, url) {
    console.log("url",url)
    const fullPath = url.startsWith('/') ? url : `/${url}`
    Taro.switchTab({ url: fullPath })
    this.setSelected(index)
  }

  setSelected(idx: number) {
    this.setState({
      selected: idx
    })
  }

  render() {
    const {list, selected, color, selectedColor} = this.state

    return (
      <CoverView className='tab-bar'>
        <CoverView className='tab-bar-border'></CoverView>
        {list.map((item, index) => {
          return (
            <CoverView key={index} className='tab-bar-item' onClick={this.switchTab.bind(this, index, item.pagePath)}>
              <CoverImage src={selected === index ? item.selectedIconPath : item.iconPath} />
              <CoverView style={{color: selected === index ? selectedColor : color}} >{item.text}</CoverView>
            </CoverView>
          )
        })}
      </CoverView>
    )
  }
}
