export default ({ route, app, from, redirect }) => {
  if (app.$auth.$state.loggedIn) {
    let roles = []
    if (app.$auth.$state.user) {
      roles =
        app.$auth.$state.user.userRolesAndPermissions &&
        app.$auth.$state.user.userRolesAndPermissions.userRoles
    }

    let rolList = []
    if (roles && roles.length) rolList = roles.map((r) => r.name)

    const isAdmin =
      rolList.includes('Administrador de sistema') ||
      rolList.includes('Administrador global')

    const adminRequired = route.meta.some((meta) => meta.requiresAdmin)

    if (adminRequired && !isAdmin) {
      try {
        redirect(201, '/forbidden')
      } catch (error) {
        // error
      }
    }
  }
}
