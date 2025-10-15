export default {
  data() {
    return {
      formBtns: {
        close: {
          show: true,
          icon: 'close',
          label: this.$i18n.t('cancelButton')
        },
        save: {
          show: this.$auth.loggedIn,
          icon: 'content-save',
          label: this.$i18n.t('saveButton'),
          props: { type: 'is-primary' }
        }
      }
    }
  },
  computed: {
    isMobileOrTablet() {
      return this.$mq === 'mobile' || this.$mq === 'tablet'
    },
    isDesktop() {
      return this.$mq === 'desktop' || this.$mq === 'widescreen'
    },
    isFullHD() {
      return this.$mq === 'fullhd'
    },
    loggedIn() {
      return this.$auth.loggedIn
    },
    user() {
      return this.$auth.$state.user
    },
    isSystemAdmin() {
      return (
        this.userHasRole('Administrador de sistema') ||
        this.userHasRole('Administrador global')
      )
    }
  },
  methods: {
    loadFormData(form, data) {
      if (form && typeof form === 'object' && data) {
        for (const key in form) {
          if (Object.hasOwnProperty.call(data, key)) {
            form[key].value = data[key]
          }
        }
      }
    },
    goBack() {
      this.$router.go(-1)
    },
    userHasRole(roleName) {
      let roles = []
      if (this.$auth.$state.user) {
        roles =
          this.$auth.$state.user.userRolesAndPermissions &&
          this.$auth.$state.user.userRolesAndPermissions.userRoles
      }

      let rolList = []
      if (roles && roles.length) rolList = roles.map((r) => r.name)

      return this.$auth.$state.user
        ? rolList.length && rolList.includes(roleName)
        : false
    },
    getImageURL(path) {
      return path && (path.includes('http') || path.includes('https'))
        ? path
        : path
        ? this.$store.state.APP_BASE_URL + path
        : null
    },
    getFallbackImage(name = 'fallback', isAvatar = false) {
      return `https://avatars.dicebear.com/v2/${
        isAvatar ? 'human' : 'jdenticon'
      }/${name}.svg`
    }
  }
}
