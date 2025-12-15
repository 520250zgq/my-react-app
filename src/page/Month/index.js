import { NavBar, DatePicker } from 'antd-mobile'
import '../Month/index.scss'
import { useState, useMemo , useEffect } from 'react'
import classNames from 'classnames'
import dayjs from 'dayjs'
import { useSelector } from 'react-redux'
import _ from 'lodash'
import DailyBill from './components/DayBill'

const Month = () => {
  // 按月分组
  const billList = useSelector(state => state.bill.billList)

  const monthGroup =  useMemo(() => {
    // 按月分组
    return _.groupBy(billList, item => dayjs(item.date).format('YYYY-MM'))
  }, [billList])


  // 控制时间选择器打开关闭
  const [dataVisible, setDateVisible] = useState(false)

  //控制时间显示状态
  const [currentDate, setCurrentDate] = useState(() =>  dayjs(new Date()).format('YYYY | MM'))

  // 获取对应月份账单
  const [currentMonthList, setCurrentMonthList] = useState([])  // 时间选择器确认事件
  const dateConfirm = (date) => {
    // 关闭时间选择器
    setDateVisible(false)

    // 设置时间
    const monthKey = dayjs(date).format('YYYY-MM')
    setCurrentDate(monthKey)

    // 获取对应月份账单存入数组
    setCurrentMonthList(monthGroup[monthKey])

  }
  // 计算统计
  const monthResult = useMemo(() => {
    if (!currentMonthList) return { income: 0, pay: 0, total: 0 }

    // 获取支出
    const pay = currentMonthList.filter(item => item.type === 'pay').reduce((pre, item) => pre + item.money, 0)

    // 获取收入
    const income = currentMonthList.filter(item => item.type === 'income').reduce((pre, item) => pre + item.money, 0)

    return {
      pay,
      income,
      result: pay + income
    }
  })

   // 首次加载
  useEffect(() => {
    const MonthValue = monthGroup[dayjs().format('YYYY-MM')]
    if(MonthValue){
      setCurrentMonthList(MonthValue)
    }
  }, [monthGroup])

  // 按照当前月的数据按照日来分组
  const dayGroup = useMemo(() => {
    if (!currentMonthList) return {}
    const group =  _.groupBy(currentMonthList, item => dayjs(item.date).format('YYYY-MM-DD'))

    return {
      dayKeys: Object.keys(group),
      group
    }
  }, [currentMonthList])

  return (
    <div className="monthlyBill">
      <NavBar className="nav" backArrow={false}>
        月度收支
      </NavBar>
      <div className="content">
        <div className="header">
          {/* 时间切换区域 */}
          <div className="date" onClick={() => setDateVisible(true)}>
            <span className="text">
              {currentDate}月账单
            </span>
          <span className= {classNames('arrow', dataVisible &&  'expand' )} ></span>
          </div>
          {/* 统计区域 */}
          <div className='twoLineOverview'>
            <div className="item">
              <span className="money">{monthResult.pay}</span>
              <span className="type">支出</span>
            </div>
            <div className="item">
              <span className="money">{monthResult.income}</span>
              <span className="type">收入</span>
            </div>
            <div className="item">
              <span className="money">{monthResult.result}</span>
              <span className="type">结余</span>
            </div>
          </div>
          {/* 时间选择器 */}
          <DatePicker
            className="kaDate"
            title="记账日期"
            precision="month"
            visible={dataVisible}
            onCancel={() => setDateVisible(false)}
            onConfirm={dateConfirm}
            onClose={() => setDateVisible(false)}
            max={new Date()
            }
          />
        </div>
        {/* 单日列表统计 */}

        {
          dayGroup?.dayKeys?.map(key => { 
            return (
                <DailyBill key={key} dadte={key} billList={dayGroup.group[key]} />
            )
          })
        }

      </div>
    </div >
  )
}

export default Month