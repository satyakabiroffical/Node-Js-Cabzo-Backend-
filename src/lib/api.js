// src/lib/api.js
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_URL,
    prepareHeaders: (headers) => {
      const token = typeof window !== 'undefined' ? localStorage.getItem('coreToken') : null
      if (token) {
        headers.set('Authorization', `${token}`)
      }

      return headers
    },
  }), // adjust baseUrl
  tagTypes: [
    'user',
    'adminProfile',
    'subAdmin',
    'company',
    'banner',
    'faq',
    'city',
    'coupon',
    'transaction',
    'vehicle category',
    'vehicle',
    'package',
    'driver',
  ], // example tag type
  endpoints: (builder) => ({
    // admi login
    adminLogin: builder.mutation({
      query: (data) => ({
        url: `/registerAdmin`,
        method: 'POST',
        body: data,
      }),
    }),
    getAdminProfile: builder.query({
      query: ({ adminId }) => `/admin/${adminId}`,
      providesTags: ['adminProfile'],
    }),
    updateAdminProfile: builder.mutation({
      query: ({ data, adminId }) => ({
        url: `/updateAdmin/${adminId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['adminProfile'],
    }),

    // user
    getUser: builder.query({
      query: ({ page, search, disable, userType }) => `/getAllUsers?page=${page}&search=${search}&disable=${disable}&userType=${userType}&limit=20`,
      providesTags: ['user'],
    }),
    getUserDetails: builder.query({
      query: ({ userId }) => `/getUserById/${userId}`,
    }),
    disableUser: builder.mutation({
      query: (userId) => ({
        url: `/admin/users/status/${userId}`,
        method: 'PATCH',
      }),
      invalidatesTags: ['user'],
    }),

    // sub admin
    createSubAdmin: builder.mutation({
      query: (data) => ({
        url: `/createSubAdmin`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['user'],
    }),

    // notification
    sendNotification: builder.mutation({
      query: (data) => ({
        url: `/notification`,
        method: 'POST',
        body: data,
      }),
    }),

    // dashboard
    getDashboard: builder.query({
      query: ({ year }) => `/admin/usersStatistics?year=${year ? year : new Date().getFullYear()}`,
    }),
    getDashboardRevenue: builder.query({
      query: ({ filter }) => `/admin/revenueStatistics?filter=${filter}`,
    }),
    getDashboardStatics: builder.query({
      query: () => `/admin/homeStats`,
    }),

    // coupon
    getCoupon: builder.query({
      query: ({ page, search, disabled }) => `/promocodes/getAll?page=${page}&search=${search}&disabled=${disabled}&limit=20`,
      providesTags: ['coupon'],
    }),
    createCoupon: builder.mutation({
      query: (data) => ({
        url: `/promocodes/add`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['coupon'],
    }),
    updateCoupon: builder.mutation({
      query: ({ data, couponId }) => ({
        url: `/promocodes/update/${couponId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['coupon'],
    }),
    deleteCoupon: builder.mutation({
      query: (id) => ({
        url: `/promocodes/delete/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['coupon'],
    }),
    disableCoupon: builder.mutation({
      query: ({ data, couponId }) => ({
        url: `/promocodes/toggle/${couponId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['coupon'],
    }),

    // transaction
    getTransaction: builder.query({
      query: ({ page, search, Type }) => `/admin/transactions?page=${page}&search=${search}&Type=${Type}`,
      providesTags: ['transaction'],
    }),
    updateTransaction: builder.mutation({
      query: ({ data, transectionId }) => ({
        url: `/admin/updateTransactionStatus?transectionId=${transectionId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['transaction'],
    }),

    // vehicle category
    getVehicleCategory: builder.query({
      query: ({ page, search, disable }) => `/getAllVehicleCategories?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['vehicle category'],
    }),
    createVehicleCategory: builder.mutation({
      query: (data) => ({
        url: `/createVehicleCategory`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['vehicle category'],
    }),
    updateVehicleCategory: builder.mutation({
      query: ({ data, categoryId }) => ({
        url: `/updateVehicleCategory/${categoryId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['vehicle category'],
    }),
    disableVehicleCategory: builder.mutation({
      query: ({ data, categoryId }) => ({
        url: `/updateVehicleCategoryStatus/${categoryId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['vehicle category'],
    }),

    // vehicle
    getVehicle: builder.query({
      query: ({ page, search, disable }) => `/getAllVehicles?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['vehicle'],
    }),
    getVehicleDetails: builder.query({
      query: ({ vehicleId }) => `/vehicle/${vehicleId}`,
    }),
    createVehicle: builder.mutation({
      query: (data) => ({
        url: `/createVehicle`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),
    updateVehicle: builder.mutation({
      query: ({ data, vehicleId }) => ({
        url: `/updateVehicle/${vehicleId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),
    disableVehicle: builder.mutation({
      query: ({ data, vehicleId }) => ({
        url: `/admin/vehicles/disable/${vehicleId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['vehicle'],
    }),

    // package
    getPackage: builder.query({
      query: ({ page, search, disable }) => `/rentalPackages?page=${page}&search=${search}&disabled=${disable}&limit=20`,
      providesTags: ['package'],
    }),
    getPackageDetails: builder.query({
      query: ({ packageId }) => `/rentalPackages/${packageId}`,
    }),
    createPackage: builder.mutation({
      query: (data) => ({
        url: `/rentalPackages`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['package'],
    }),
    updatePackage: builder.mutation({
      query: ({ data, packageId }) => ({
        url: `/rentalPackages/${packageId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['package'],
    }),
    disablePackage: builder.mutation({
      query: ({ data, packageId }) => ({
        url: `/rentalPackages/status/${packageId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['package'],
    }),

    // driver
    getDriver: builder.query({
      query: ({ page, search, disable }) => `/driver/getAllDriver?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['driver'],
    }),
    getDriverDetails: builder.query({
      query: ({ driverId }) => `/driver/getDriverProfile/${driverId}`,
    }),
    createDriver: builder.mutation({
      query: (data) => ({
        url: `/admin/driver`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    updateDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `driver/update?userId=${driverId}&userType=Driver`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    disableDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/admin/drivers/status/${driverId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),
    verifyDriver: builder.mutation({
      query: ({ data, driverId }) => ({
        url: `/admin/verify/${driverId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['driver'],
    }),

    // fleet
    getFleet: builder.query({
      query: ({ page, search, disable }) => `/fleet/getAllFleets?page=${page}&search=${search}&disable=${disable}&limit=20`,
      providesTags: ['fleet'],
    }),
    getFleetDetails: builder.query({
      query: ({ fleetId }) => `/driver/getDriverProfile/${fleetId}`,
    }),
    disableFleet: builder.mutation({
      query: ({ data, fleetId }) => ({
        url: `/fleet/status/${fleetId}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['fleet'],
    }),

    // faq
    getFaq: builder.query({
      query: ({ page, search }) => `/getAllQuestion?page=${page}&search=${search}`,
      providesTags: ['faq'],
    }),
    createFaq: builder.mutation({
      query: (data) => ({
        url: `/createQuestion`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['faq'],
    }),
    updateFaq: builder.mutation({
      query: ({ data, faqId }) => ({
        url: `/updateQuestion/${faqId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['faq'],
    }),
    deleteFaq: builder.mutation({
      query: (id) => ({
        url: `/deleteQuestion/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['faq'],
    }),

    // company
    getCompany: builder.query({
      query: () => `/company/getCompany`,
      providesTags: ['company'],
    }),
    updateCompany: builder.mutation({
      query: ({ data, companyId }) => ({
        url: `/company/updateCompany?companyId=${companyId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['company'],
    }),

    // city
    getCities: builder.query({
      query: ({ page, search }) => `/getAllCities?page=${page}&search=${search}&limit=20`,
      providesTags: ['city'],
    }),
    createCity: builder.mutation({
      query: (data) => ({
        url: `/createCity`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['city'],
    }),
    updateCity: builder.mutation({
      query: ({ data, cityId }) => ({
        url: `/updateCity/${cityId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['city'],
    }),
    deleteCity: builder.mutation({
      query: ({ cityId }) => ({
        url: `/deleteCity/${cityId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['city'],
    }),

    // banner
    getBanner: builder.query({
      query: () => `/banners/getActiveBanners`,
      providesTags: ['banner'],
    }),
    createBanner: builder.mutation({
      query: (data) => ({
        url: `/banners/add`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['banner'],
    }),
    updateBanner: builder.mutation({
      query: ({ data, bannerId }) => ({
        url: `/banners/update/${bannerId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['banner'],
    }),
    deleteBanner: builder.mutation({
      query: ({ bannerId }) => ({
        url: `/banners/delete/${bannerId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['banner'],
    }),
  }),
})

// auto-generated hooks
export const {
  useAdminLoginMutation,
  useGetAdminProfileQuery,
  useUpdateAdminProfileMutation,
  useCreateSubAdminMutation,
  useGetUserQuery,
  useGetUserDetailsQuery,
  useDisableUserMutation,
  useGetFaqQuery,
  useCreateFaqMutation,
  useUpdateFaqMutation,
  useDeleteFaqMutation,
  useGetCompanyQuery,
  useUpdateCompanyMutation,
  useGetTransactionQuery,
  useUpdateTransactionMutation,
  useSendNotificationMutation,
  useGetDashboardQuery,
  useGetDashboardRevenueQuery,
  useGetCouponQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
  useDisableCouponMutation,
  useGetVehicleCategoryQuery,
  useCreateVehicleCategoryMutation,
  useUpdateVehicleCategoryMutation,
  useDisableVehicleCategoryMutation,
  useGetVehicleQuery,
  useGetVehicleDetailsQuery,
  useCreateVehicleMutation,
  useUpdateVehicleMutation,
  useDisableVehicleMutation,
  useGetDriverQuery,
  useGetDriverDetailsQuery,
  useCreateDriverMutation,
  useUpdateDriverMutation,
  useDisableDriverMutation,
  useVerifyDriverMutation,
  useGetFleetQuery,
  useGetFleetDetailsQuery,
  useDisableFleetMutation,
  useGetPackageQuery,
  useGetPackageDetailsQuery,
  useCreatePackageMutation,
  useUpdatePackageMutation,
  useDisablePackageMutation,
  useGetCitiesQuery,
  useCreateCityMutation,
  useUpdateCityMutation,
  useDeleteCityMutation,
  useGetBannerQuery,
  useCreateBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
  useGetDashboardStaticsQuery,
} = api
