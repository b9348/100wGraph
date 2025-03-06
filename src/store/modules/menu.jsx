import { createSlice } from '@reduxjs/toolkit'

const defaultCollapse = JSON.parse(localStorage.getItem('sideCollapsed') || false)
const defaultSelectedKeys = [localStorage.getItem('selectKeys') || '/m/homepage']
const defaultOpenKeys = JSON.parse(localStorage.getItem('openKeys') || '[]')


const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    menuList: [
      { label: '首页', key: '/m/homepage', icon: 'HomeOutlined' },
      { 
        label: '位移',
        key: '/m/gaseousPhase',
        icon: 'OrderedListOutlined',
        children: [
          { label: '柱状图', key: '/m/gaseousPhase/bar' },
          { label: '折线图', key: '/m/gaseousPhase/line' },
          { label: '表格', key: '/m/gaseousPhase/table' }
        ]
      },
      { 
        label: '速度',
        key: '/m/liquidPhase',
        icon: 'OrderedListOutlined',
        children: [
          { label: '柱状图', key: '/m/liquidPhase/bar' },
          { label: '折线图', key: '/m/liquidPhase/line' },
          { label: '表格', key: '/m/liquidPhase/table' }
        ]
      },
      { 
        label: '加速度',
        key: '/m/comboPhase',
        icon: 'OrderedListOutlined',
        children: [
          { label: '柱状图', key: '/m/comboPhase/bar' },
          { label: '折线图', key: '/m/comboPhase/line' },
          { label: '表格', key: '/m/comboPhase/table' }
        ]
      }
    ],
    collapsed: defaultCollapse,
    selectKeys: defaultSelectedKeys,
    openKeys: defaultOpenKeys
  },
  reducers: {
    toggleMenu: (state) => {
      state.collapsed = !state.collapsed
      localStorage.setItem('sideCollapsed', state.collapsed)
    },
    setSelectKeys: (state, action) => {
      state.selectKeys = [action.payload]
    }
  }
})

export const {
  toggleMenu,
  setSelectKeys
} = menuSlice.actions

export default menuSlice.reducer