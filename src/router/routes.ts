import HomeView from '../views/HomeView.vue'
import OtherView from '../views/OtherView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/other',
    name: 'other',
    component: OtherView,
  },
]

export default routes
