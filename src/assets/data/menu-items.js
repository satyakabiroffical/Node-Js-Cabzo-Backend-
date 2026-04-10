const AllRoutes = [
  {
    key: 'general',
    label: 'GENERAL',
    isTitle: true,
  },
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'solar:widget-5-bold-duotone',
    url: '/dashboard',
  },
  {
    key: 'user',
    label: 'User',
    icon: 'solar:users-group-two-rounded-bold-duotone',
    url: '/user/user-list',
    permission: 'User',
  },

  // {
  //   key: 'subAdmin',
  //   label: 'Sub Admin',
  //   icon: 'solar:shield-user-line-duotone',
  //   url: '/subAdmin/subAdmin-list',
  //   permission: 'SubAdmin',
  // },

  {
    key: 'home-banner',
    label: 'Home Banner',
    icon: 'solar:gallery-wide-line-duotone',
    url: '/home-banner',
    permission: 'Banner',
  },
  {
    key: 'city',
    label: 'City',
    icon: 'solar:city-line-duotone',
    url: '/city/city-list',
    permission: 'City',
  },
  {
    key: 'vehicle-category',
    label: 'Vehicle Category',
    icon: 'solar:widget-3-line-duotone',
    url: '/vehicle-category/category-list',
    permission: 'Category',
  },
  {
    key: 'vehicle',
    label: 'Vehicle',
    icon: 'solar:document-text-line-duotone',
    url: '/vehicle/vehicle-list',
    permission: 'Driver',
  },
  {
    key: 'driver',
    label: 'Driver',
    icon: 'solar:user-id-line-duotone',
    url: '/driver/driver-list',
    permission: 'Driver',
  },
  {
    key: 'fleet-owner',
    label: 'Fleet Owner',
    icon: 'solar:bus-line-duotone',
    url: '/fleet/fleet-list',
    permission: 'FleetOwner',
  },
  {
    key: 'package',
    label: 'Package',
    icon: 'solar:bag-smile-line-duotone',
    url: '/package/package-list',
    permission: 'Package',
  },
  {
    key: 'coupon',
    label: 'Coupon',
    icon: 'solar:tag-price-line-duotone',
    url: '/coupon/coupon-list',
    permission: 'Coupon',
  },
  {
    key: 'transaction',
    label: 'Transaction',
    icon: 'solar:file-download-line-duotone',
    url: '/transaction',
    permission: 'Transaction',
  },
  {
    key: 'notification',
    label: 'Notification',
    icon: 'solar:bell-bold-duotone',
    url: '/notification',
    permission: 'Notification',
  },
  {
    key: 'faq',
    label: 'Faq',
    icon: 'solar:question-circle-bold-duotone',
    url: '/faq/faq-list',
    permission: 'Faq',
  },
  {
    key: 'company',
    label: 'Company',
    icon: 'solar:settings-bold-duotone',
    url: '/company',
    permission: 'Company',
  },
]
const userData = typeof window !== 'undefined' ? localStorage.getItem('userData') : null

export const MENU_ITEMS = userData
  ? JSON.parse(userData)?.userType === 'Admin'
    ? AllRoutes
    : AllRoutes.filter((item) => {
        // always include these keys even for sub-admins
        const alwaysIncludeKeys = ['general', 'dashboard']
        if (alwaysIncludeKeys.includes(item.key)) return true

        if (item.permission) {
          return JSON.parse(userData)?.permissions?.includes(item.permission)
        }
        return true
      })
  : []

export const getMenuItems = () => {
  if (typeof window === 'undefined') return [] // SSR safe

  const alwaysIncludeKeys = ['general', 'dashboard']

  try {
    return AllRoutes

    const raw = localStorage.getItem('userData')
    if (!raw) return AllRoutes.filter((i) => alwaysIncludeKeys.includes(i.key))

    const user = JSON.parse(raw)
    if (user?.userType === 'Admin') {
      return AllRoutes
    }

    const permissions = Array.isArray(user?.permissions) ? user.permissions : []

    return AllRoutes.filter((item) => {
      if (alwaysIncludeKeys.includes(item.key)) return true
      if (item.permission) return permissions.includes(item.permission)
      return true
    })
  } catch (e) {
    return AllRoutes.filter((i) => alwaysIncludeKeys.includes(i.key))
  }
}
