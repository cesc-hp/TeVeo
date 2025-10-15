<template>
  <div>
    <!-- <title-bar :title-stack="titleStack" /> -->
    <section class="section is-main-section">
      <b-loading
        v-model="loading"
        :is-full-page="false"
        :can-cancel="false"
      ></b-loading>
      <tiles>
        <dynamic-form
          :is-in-modal="false"
          card-icon="account-circle"
          class="full-height"
          :card-title="$t('editProfile')"
          :locale="$i18n.locale"
          :edition-mode="false"
          :clear-on-close="false"
          :vbtn="vbtn"
          :form="userDefs.form"
          :submit-url="`/Account/UpdateUserRegistered?clientUri=${$store.state.APP_BASE_URL}/profile`"
          @form-saved="emitAssociate"
        ></dynamic-form>
        <card-component
          :is-in-modal="false"
          :title="$t('Profile')"
          icon="account"
          class="no-footer profile-card"
          style="width: 100%; height: 100%"
        >
          <template #header-extra-content>
            <b-tooltip
              :square="false"
              :active="true"
              :label="$t('changePassword')"
              position="is-left"
            >
              <b-button
                type="is-ghost button-only-icon"
                rounded
                class="mr-4 m-1"
                @click="changePassword"
              >
                <b-icon icon="key-chain" custom-size="mdi-24px"></b-icon>
              </b-button>
            </b-tooltip>
          </template>
          <b-image
            :src="currentUserAvatar"
            alt="Profile Avatar"
            :rounded="true"
            placeholder=".png"
            class="column is-4 is-offset-4 is-aligned-center"
          ></b-image>

          <b-field expanded :label="$t('personNames')">
            <b-input
              v-model="currentUserName"
              name="name"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr />
          <b-field
            v-if="currentUser.lastName"
            expanded
            :label="$t('lastNames')"
          >
            <b-input
              v-model="currentUser.lastName"
              name="lastname"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.lastName" />
          <b-field
            v-if="currentUser.identityNumber"
            expanded
            :label="$t('identityNumber')"
          >
            <b-input
              v-model="currentUser.identityNumber"
              name="identityNumber"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.identityNumber" />
          <b-field
            v-if="profile.phoneNumber"
            expanded
            :label="$t('phoneNumber')"
          >
            <b-input
              v-model="profile.phoneNumber"
              name="phoneNumber"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="profile.phoneNumber" />
          <b-field v-if="currentUser.userName" expanded :label="$t('userName')">
            <b-input
              v-model="currentUser.userName"
              name="userName"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.userName" />
          <b-field v-if="currentUser.email" expanded :label="$t('email')">
            <b-input
              v-model="currentUser.email"
              name="email"
              type="email"
              readonly
              custom-class="is-static"
            />
          </b-field>
          <hr v-if="currentUser.email" />
        </card-component>
      </tiles>
      <!-- <password-update-form /> -->
    </section>
  </div>
</template>

<script>
import {
  TextComponent,
  TagListComponent,
  UserAvatar,
  EmailComponent,
  DynamicForm,
  ChangePasswordForm
} from 'premium-tesh-ui-lib'

// const idRule = /^[A-Za-z0-9]{8,20}$/

const phoneRule =
  /^(\(\+?\d{2,3}\)[*|\s|\-|.]?(([\d][*|\s|\-|.]?){6})(([\d][\s|\-|.]?){2})?|(\+?[\d][\s|\-|.]?){8}(([\d][\s|\-|.]?){2}(([\d][\s|\-|.]?){2})?)?)$/

export default {
  name: 'Profile',
  components: {
    DynamicForm
  },
  middleware: 'auth',
  async asyncData({ $axios, app }) {
    const profile = await $axios.get(`/Account/WhoAmi`)
    return { profile: profile.data }
  },
  data() {
    return {
      users: [],
      profile: {},
      loading: false,
      dataReadonly: true,
      userDefs: {
        form: {
          avatar: {
            type: UserAvatar,
            default: this.$store.state.userAvatar,
            'field-wrapper': {
              class: 'is-4 is-offset-4 is-aligned-center',
              style: 'display: inline-grid'
            },
            'field-input': {
              label: this.$t('avatar'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('avatar').toLowerCase()
              }),
              isRequired: false,
              horizontal: false,
              expanded: true
            },
            readonly: false,
            isRequired: false
          },
          fullName: {
            type: TextComponent,
            default: this.$store.state.user && this.$store.state.user.userName,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('personNames'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('personNames').toLowerCase()
              })
            }
          },
          newUserName: {
            type: TextComponent,
            default: this.$auth.user.userName,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('userName'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('userName').toLowerCase()
              })
            }
          },
          userName: {
            type: TextComponent,
            default: this.$auth.user.userName,
            'field-wrapper': { style: 'display: none' },
            'field-input': {
              label: this.$t('userName'),
              isUserName: false,
              placeholder: this.$t('placeholder', {
                key: this.$t('userName').toLowerCase()
              }),
              isRequired: false
            }
          },
          phoneNumber: {
            type: TagListComponent,
            default: [this.$auth.user.phoneNumber],
            render: (v) => v || [],
            save: (v) => v && v.join(','),
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('phoneNumber'),
              placeholder: this.$t('placeholder', {
                key: this.$t('phoneNumber').toLowerCase()
              }),
              customRule: phoneRule,
              isRequired: false
            }
          },
          email: {
            type: EmailComponent,
            default: this.$store.state.userEmail,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('email'),
              placeholder: this.$t('placeholder', {
                key: this.$t('email').toLowerCase()
              }),
              expanded: true,
              isRequired: false
            }
          },
          password: {
            type: null,
            'field-wrapper': { style: 'display: none' }
          }
        }
      },
      showChangePasswordModal: false,
      userId: undefined,
      vbtn: {
        close: {
          icon: 'close',
          label: this.$t('cancelLabel'),
          props: {},
          show: false
        },
        save: {
          show: this.$auth.loggedIn,
          icon: 'content-save',
          label: this.$i18n.t('saveButton'),
          props: {
            type: 'is-primary'
          }
        }
      }
    }
  },
  head() {
    return {
      title: 'Profile — PremiumTesh'
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Profile']
    },
    currentUser() {
      return this.$auth.$state.user
    },
    currentUserName() {
      return (
        this.currentUser.name ||
        this.currentUser.fullName ||
        this.currentUser.userName ||
        ''
      )
    },
    currentUserAvatar() {
      return (
        this.currentUser.avatar ||
        this.currentUser.avatarstr ||
        this.currentUser.picture ||
        this.currentUser.picturestr ||
        `https://avatars.dicebear.com/v2/human/${this.currentUserName}.svg?options[mood][]=happy`
      )
    },
    getBasePath() {
      return `/Account/WhoAmi`
    }
    // editPerfil() {}
  },
  created() {},
  mounted() {
    // this.getProfile()
    Object.keys(this.userDefs.form).forEach((key) => {
      if (key === 'name')
        this.userDefs.form[key].value =
          this.currentUser[key] ||
          this.currentUser.fullName ||
          this.currentUser.userName ||
          ''
      else if (key === 'phoneNumber')
        this.userDefs.form[key].value = this.currentUser[key]
          ? this.currentUser[key].split(',')
          : []
      else this.userDefs.form[key].value = this.currentUser[key] || null
    })
  },
  methods: {
    changePassword() {
      this.$buefy.modal.open({
        parent: this,
        component: ChangePasswordForm,
        props: {
          isInModal: true,
          locale: this.$i18n.locale,
          title: this.$t('changePassword'),
          requiresCurrentPassword: true
        },
        events: {
          save: (values) => {
            values.newPassword = values.password
            this.$axios
              .post('Account/SetUserPassword', values)
              .then(() => {
                this.$buefy.toast.open({
                  message: this.$t('passwordChanged'),
                  type: 'is-success'
                })
              })
              .catch((err) => {
                this.$buefy.toast.open({
                  message: err && err.data ? err.data.message : 'Error',
                  type: 'is-danger'
                })
              })
          }
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    getProfile() {
      this.loading = true
      this.$axios
        .get(this.getBasePath)
        .then((response) => {
          this.profile = response.data
        })
        .finally(() => {
          this.loading = false
        })
    },
    emitAssociate() {
      this.$emit('form-saved')
      this.$buefy.toast.open({
        message: this.$t('editSuccess'),
        type: 'is-success'
      })
      this.getProfile()
    }
  }
}
</script>
<i18n>
{
  "en": {
    "personNames": "Name",
    "lastNames": "Last Name",
    "lastNamesPlaceholder": "Put your last name here...",
    "phoneNumber": "Phone number",
    "email": "Email",
    "userName": "User Name",
    "identityNumber": "ID",
    "address": "Address",
    "picture": "Picture",
    "avatar": "Avatar",
    "field": "Field",
    "value": "Value",
    "productionRoles": "Production Roles",
    "editProfile": "Edit Profile",
    "deletePerson": "Delete Profile",
    "cancelLabel": "Cancel",
    "changePassword": "Change Password",
    "Profile": "Profile",
    "placeholder": "Enter a {key} here...",
    "currentPassword": "Current password"
  },
  "es": {
    "personNames": "Nombre(s)",
    "lastNames": "Apellidos",
    "lastNamesPlaceholder": "Introduzca sus apellidos...",
    "phoneNumber": "Número teléfono",
    "email": "Correo",
    "userName": "Nombre Usuario",
    "identityNumber": "CI",
    "address": "Dirección",
    "picture": "Foto",
    "avatar": "Avatar",
    "field": "Campo",
    "value": "Valor",
    "productionRoles": "Roles de Producción",
    "editProfile": "Editar Perfil",
    "deletePerson": "Eliminar Perfil",
    "cancelLabel": "Cancelar",
    "changePassword": "Cambiar Contraseña",
    "Profile": "Perfil",
    "placeholder": "Introduzca un(a) {key}...",
    "currentPassword": "Contraseña actual"
  }
}
</i18n>
