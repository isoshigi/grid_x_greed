import { useCompanyStore } from '@/stores'

export function postX() {
  const company = useCompanyStore()
  const electricity = company.totalProductions['electricity']!
  const text = encodeURIComponent(
    `現在の総発電容量: ${electricity.amount}${electricity.type.unit}/秒`
  )
  const url = encodeURIComponent(window.location.href)
  const hashtags = encodeURIComponent('Grid_x_Greed')
  const xIntentUrl =
    `https://twitter.com/intent/tweet?text=${text}&url=${url}&hashtags=${hashtags}`
  window.open(xIntentUrl, "_blank", "width=600,height=400")
}
