<template>
  <div id="app">
    <nav-bar-expanded
      :app-name="appName"
      :app-logo="require('@/static/icon.png')"
      :menu="menu"
      :show-auth-and-register="true"
      :locale="$i18n.locale"
      :custom-avatar="user ? true : false"
      user-field="userEmailOrName"
      @register-data="registerUser"
      @user-forgot="recoveryPassword"
      @cancel-all="userFullName = null"
      @logout="
        () => {
          $router.push('/')
        }
      "
    >
      <template #custom-avatar>
        <span
          v-if="isMobileOrTablet"
          class="is-inline-flex is-fullwidth"
          style="align-items: center"
        >
          <avatar
            :image="user.avatar"
            :fullname="user.fullName"
            :size="32"
            color="#71c837"
          />
          {{ user.userName }}
        </span>
        <avatar
          v-else
          :image="user.avatar"
          :fullname="user.fullName"
          :size="32"
          color="#71c837"
        />
      </template>
      <template #register-extra-fields>
        <text-component
          v-model="userFullName"
          :label="$t('fullName')"
          :horizontal="false"
          :placeholder="$t('placeholder', { key: $t('fullName') })"
        />
      </template>
      <template #navbar-brand-left>
        <b-icon
          icon="menu"
          custom-size="mdi-36px"
          :class="isMobileOrTablet ? 'ml-1' : 'ml-3'"
          style="cursor: pointer"
          :type="reduce ? 'is-white' : 'is-primary'"
          @click.native="reduce = !reduce"
        />
      </template>
      <template v-if="$route.path.includes('/home')" #navbar-items>
        <b-field id="navbar-searcher" class="fadeIn animated faster">
          <b-input
            v-model="searchCriteria"
            :placeholder="$t('search')"
            :icon-clickable="true"
            type="search"
            icon="magnify"
            expanded
            @icon-click="search"
            @keydown.enter.native="search"
          >
          </b-input>
        </b-field>
      </template>
    </nav-bar-expanded>
    <Sidebar
      class="fadeIn animated faster"
      :reduce="reduce"
      @close-menu="closeMenu"
    />
    <nuxt :style="isMobileOrTablet ? '' : 'padding-left: 4.5rem'" />
    <FooterBar :style="isMobileOrTablet ? '' : 'padding-left: 5.0rem'" />
  </div>
</template>

<script>
import { NavBarExpanded } from 'premium-tesh-ui-lib'
import { mapGetters } from 'vuex'
import Avatar from 'vue-avatar-component'
import Sidebar from '@/components/SidebarExpanded'
import FooterBar from '@/components/FooterBar.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  name: 'App',
  components: { NavBarExpanded, Sidebar, FooterBar, Avatar },
  mixins: [utilitiesMixin],
  data() {
    return {
      appName: this.$config.appName,
      appVersion: this.$config.appName,
      reduce: true,
      userFullName: '',
      searchCriteria: ''
    }
  },
  computed: {
    ...mapGetters(['userIsAdmin', 'userRoles']),
    menu() {
      if (this.isSystemAdmin) {
        return [
          [
            {
              label: this.$t('publicationLabel'),
              props: { isHoverable: true },
              items: [
                {
                  to: '/publication',
                  label: this.$tc('publication', 2),
                  icon: 'postage-stamp'
                }
                // {
                //   to: '/recomendationSystem',
                //   label: this.$t('recomendationSystemLabel'),
                //   icon: 'animation-play-outline'
                // },
                // {
                //   to: '/subscribedUser',
                //   label: this.$t('subscribedUserLabel'),
                //   icon: 'animation-play-outline'
                // },
                // {
                //   to: '/userComment',
                //   label: this.$t('userCommentLabel'),
                //   icon: 'animation-play-outline'
                // }
              ]
            }
          ],
          [
            {
              label: this.$t('mediasLabel'),
              props: { isHoverable: true },
              items: [
                {
                  to: '/media',
                  label: this.$t('mediasLabel'),
                  icon: 'pump'
                },
                {
                  to: '/audioStream',
                  label: this.$tc('audioStreamLabel', 2),
                  icon: 'music-box-outline'
                },
                // {
                //   to: '/audioStreamHeartbeat',
                //   label: this.$t('audioStreamHeartbeatLabel'),
                //   icon: 'animation-play-outline'
                // },
                {
                  to: '/videoStream',
                  label: this.$tc('videoStreamLabel', 2),
                  icon: 'video-box'
                }
                // {
                //   to: '/videoStreamHeartbeat',
                //   label: this.$t('videoStreamHeartbeatLabel'),
                //   icon: 'animation-play-outline'
                // }
              ]
            }
          ],
          [
            {
              label: 'WOWZA',
              props: { isHoverable: true },
              items: [
                {
                  to: '/incomingStream',
                  label: this.$tc('incomingStreamLabel', 2),
                  icon: 'cast-audio-variant'
                },
                {
                  to: '/incomingStreamJSON',
                  label: this.$t('incomingStreamXMLLabel'),
                  icon: 'layers-triple'
                },
                {
                  to: '/streamTarget',
                  label: this.$tc('streamTargetLabel', 2),
                  icon: 'cast'
                },
                {
                  to: '/streamTargetRepl',
                  label: this.$tc('streamTargetReplLabel', 2),
                  icon: 'cast-connected'
                }
                // {
                //   to: '/scheduleTransmission',
                //   label: this.$t('scheduleTransmissionLabel'),
                //   icon: 'animation-play-outline'
                // }
              ]
            }
          ],
          [
            {
              label: this.$tc('cchannel', 2),
              props: { isHoverable: true },
              items: [
                {
                  to: '/contentChannel/mine',
                  label: this.$t('myChannels'),
                  icon: 'movie-filter-outline'
                },
                {
                  to: '/contentChannel',
                  label: this.$tc('channelLabel', 2),
                  icon: 'movie'
                },
                {
                  to: '/contentChannelRequest',
                  label: this.$t('contentChannelRequestLabel'),
                  icon: 'movie-edit'
                }
              ]
            }
          ],
          [
            {
              label: this.$tc('socialMedia', 2),
              props: { isHoverable: true },
              items: [
                // {
                //   to: '/',
                //   label: this.$tc('socialMediaProfiles', 2),
                //   icon: 'account-box-multiple-outline'
                // },
                {
                  to: '/socialMediaAccounts',
                  label: this.$tc('rtmpAccount', 2),
                  icon: 'account-group-outline'
                }
              ]
            }
          ]
        ]
      } else if (this.$auth.loggedIn) {
        return [
          [
            {
              label: this.$tc('cchannel', 2),
              props: { isHoverable: true },
              items: [
                {
                  to: '/contentChannel/mine',
                  label: this.$t('myChannels'),
                  icon: 'movie-filter-outline'
                },
                {
                  to: '/contentChannelRequest',
                  label: this.$t('contentChannelRequestLabel'),
                  icon: 'movie-edit'
                }
              ]
            }
          ]
          // [
          //   {
          //     label: this.$tc('socialMedia', 2),
          //     props: { isHoverable: true },
          //     items: [
          //       {
          //         to: '/',
          //         label: this.$tc('socialMediaProfiles', 2),
          //         icon: 'account-box-multiple-outline'
          //       },
          //       {
          //         to: '/',
          //         label: this.$tc('rtmpAccount', 2),
          //         icon: 'account-group-outline'
          //       }
          //     ]
          //   }
          // ]
        ]
      } else {
        return []
      }
    }
  },
  watch: {
    user(newVal) {
      this.$store.commit('defineUserRoles', newVal.roles)
      this.$store.commit('defineUserPermissions', newVal.permissions)
    },
    searchCriteria(newVal) {
      if (!newVal)
        this.$store.commit('basic', {
          key: 'searchCriteria',
          value: ''
        })
    }
  },
  mounted() {
    document.documentElement.classList.add('has-aside-left')
    document.documentElement.classList.add('has-aside-mobile-transition')
    document.documentElement.classList.add('has-navbar-fixed-top')
    document.documentElement.classList.add('has-aside-expanded')
    this.searchCriteria = this.$store.state.searchCriteria
  },
  methods: {
    menuClick(item) {
      if (item.action && item.action === 'dark-mode-toggle') {
        this.$store.commit('darkModeToggle')
      }
    },
    search(criteria) {
      this.$store.commit('basic', {
        key: 'searchCriteria',
        value: this.searchCriteria
      })
    },
    registerUser(data) {
      this.$axios
        .post('Account/RegisterUser', {
          username: data.user,
          email: data.user,
          password: data.password,
          confirmPassword: data.confirmPassword,
          avatar: '',
          fullName: this.userFullName,
          clientURI: `${this.$store.state.APP_BASE_URL}/profile`
        })
        .then(() => {
          this.$buefy.toast.open({
            message: this.$t('registerSuccess'),
            type: 'is-success',
            duration: 5000
          })
        })
        .catch((err) => {
          // eslint-disable-next-line no-console
          console.log(err.response.data.message || err.message)
          this.$buefy.toast.open({
            message: err.response.data.message || err.message,
            type: 'is-danger'
          })
        })
    },
    recoveryPassword(email) {
      this.$axios
        .post('Account/ChangePasswordForBeingForgotten', {
          userEmailOrName: email,
          clientURI: `${this.$store.state.APP_BASE_URL}/reset-password`
        })
        .then((response) => {
          // eslint-disable-next-line no-console
          console.log(response)
        })
        .catch((err) => {
          // eslint-disable-next-line no-console
          console.log(err.response.data.message || err.message)
          this.$buefy.toast.open({
            message: err.response.data.message || err.message,
            type: 'is-danger'
          })
        })
    },
    closeMenu() {
      this.reduce = true
    }
  }
}
</script>
