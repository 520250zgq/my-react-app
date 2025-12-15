import classNames from 'classnames'
import './index.scss'
import { useMemo } from 'react'
import { billTypeToName } from '@/contents/index'
import { useState } from 'react'
import Icon from '@/components/Icon'

const DailyBill = ({dadte, billList }) => {
  const dayresult = useMemo(() => { 
    const pay = billList.filter(item => item.type === 'pay').reduce((pre, item) => pre + item.money, 0)
    const income = billList.filter(item => item.type === 'income').reduce((pre, item) => pre + item.money, 0)
    return {
      pay,
      income,
      result: pay + income
    }
  }, [billList])

  // 声明状态控制单日详情显示
  const [visible, setVisible] = useState(false)

  return (
    <div className={classNames('dailyBill')}>
      <div className="header">
        <div className="dateIcon">
          <span className="date">{'03月23日'}</span>
          <span className={classNames('arrow', { 'expand': visible })} onClick={() => setVisible(!visible)} ></span>
        </div>
        <div className="oneLineOverview">
          <div className="pay">
            <span className="type">支出</span>
            <span className="money">{dayresult.pay}</span>
          </div>
          <div className="income">
            <span className="type">收入</span>
            <span className="money">{dayresult.income}</span>
          </div>
          <div className="balance">
            <span className="money">{dayresult.result}</span>
            <span className="type">结余</span>
          </div>
        </div>
      </div>
      {/* 单日列表 */}
<div className="billList" style={{ display: !visible && 'none' }} >
  {billList.map(item => {
    return (
      <div className="bill" key={item.id}>
        <Icon type={item.useFor} />
        <div className="detail">
          <div className="billType">{ billTypeToName[ item.useFor]}</div>
        </div>
        <div className={classNames('money', item.type)}>
          {item.money.toFixed(2)}
        </div>
      </div>
    )
  })}
</div>
    </div>
  )
}
export default DailyBill