import Layout from '../page/Layout'
import New from '../page/New'
import Year from '../page/Year'
import Month from '../page/Month'
import { createBrowserRouter } from 'react-router-dom'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/year',
        element: <Year />
      },
      {
        
        index: 'true',
        element: <Month />
      }
    ],
  
  },

  {
    path:'/new',
    element: <New />
  }
])

export default router