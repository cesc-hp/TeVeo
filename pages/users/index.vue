<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="users"
        :locale="$i18n.locale"
        :data-url="getBasePath()"
        v-bind="userDefs"
        @before-form-open="setRoles()"
        @form-open="setOldValue"
      >
        <template #extra-row-buttons="slotProps">
          <b-tooltip label="Change password" position="is-top" type="is-white">
            <b-button
              icon-left="key"
              :rounded="userDefs.vicon.roundedButtons"
              :class="userDefs.vicon.class"
              :size="userDefs.vicon.size"
              @click.stop="setPassword(slotProps.record.id)"
            ></b-button>
          </b-tooltip>
        </template>
      </server-table-component>
    </section>
    <b-modal
      :active.sync="showChangePasswordModal"
      has-modal-card
      trap-focus
      aria-role="dialog"
      aria-modal
      :can-cancel="['escape', 'x']"
    >
      <change-password-form
        :is-in-modal="true"
        :is-moderate="true"
        @save="changePassword"
      ></change-password-form>
    </b-modal>
  </div>
</template>

<script>
import {
  TextComponent,
  EmailComponent,
  SelectComponent,
  LargeTextColumnComponent,
  DateColumnComponent
} from 'premium-tesh-ui-lib'

export default {
  name: 'User',
  meta: { requiresAdmin: true },
  middleware: 'guest',
  data() {
    return {
      userDefs: {
        vtable: {
          headers: [
            {
              text: this.$t('userName'),
              value: 'userName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('email'),
              value: 'email',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('roleName'),
              value: 'roleName',
              align: 'left',
              render: {
                type: LargeTextColumnComponent,
                props: {
                  textLenght: 20,
                  content: 'Roles',
                  showCopyButton: false,
                  showDisplayButton: true,
                  locale: this.$i18n.locale,
                  tooltipPosition: 'is-top'
                }
              },
              sortable: true
            },
            {
              text: this.$t('createdBy'),
              value: 'createdBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              }
            },
            {
              text: this.$t('createDateTime'),
              value: 'createDateTime',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              }
            },
            {
              text: this.$t('modifiedBy'),
              value: 'modifiedBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              }
            },
            {
              text: this.$t('modifyDateTime'),
              value: 'modifyDateTime',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              }
            },
            {
              text: '',
              value: '',
              fixed: true,
              sortable: false,
              cellClass: 'pa-1 is-inline-flex',
              action: true
            }
          ]
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: true,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editButton'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteButton'),
              type: 'is-primary',
              position: 'is-top'
            }
          }
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        editModalTitle: this.$t('cardTitle'),
        headerIcon: 'account',
        form: {
          userName: {
            type: TextComponent,
            value: 'userName',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('userName'),
              isUserName: true
            }
          },
          roleName: {
            type: SelectComponent,
            value: 'roleName',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('roleName'),
              placeholder: this.$t('addRole'),
              optionItems: this.roleItems,
              optionId: 'id',
              optionName: 'name',
              expanded: true
            }
          },
          // phoneNumber: {
          //   type: NumberComponent,
          //   value: 'phoneNumber',
          //   default: '',
          //   'field-wrapper': { class: 'is-12' },
          //   'field-input': {
          //     label: this.$t('phoneNumber'),
          //     controls: false
          //   }
          // },
          email: {
            type: EmailComponent,
            value: 'email',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('email')
            }
          }
        },
        findDataFieldResult: 'users',
        findRecordsCount: 'totalCount',
        findSearchField: 'searchText',
        paginationLengthField: 'pageSize'
      },
      updateUrl: `${this.getBasePath()}?applicationName=${
        this.$config.APP_NAME_FOR_IDENTITY
      }`,
      createUrl: `${this.getBasePath()}?applicationName=${
        this.$config.APP_NAME_FOR_IDENTITY
      }`,
      findUrl: this.getBasePath(),
      crud: {
        // CRUD
        findOne: async (id) => {
          const findOneUrl = `${this.getBasePath()}/${id}?applicationName=${
            this.$config.APP_NAME_FOR_IDENTITY
          }`
          try {
            const { data } = await this.$axios.get(findOneUrl)
            return { status: 200, data }
          } catch (e) {
            if (e.response) {
              return { status: e.response.status, error: e.response.data }
            } else if (e.request) {
              return { status: e.status, error: e.toJSON().message }
            }
          }
        }
      },
      showChangePasswordModal: false,
      userId: undefined,
      roleItems: []
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    },
    locale() {
      return this.$i18n.locale
    }
  },
  async mounted() {
    await this.getRoles()
  },
  methods: {
    getBasePath() {
      return `${this.$store.state.APP_BASE_URL}${this.$store.state.API_IDENTITY_PREFIX}/Users`
    },
    getFindUrl() {
      return (
        `${this.getBasePath()}?applicationName=` +
        this.$config.APP_NAME_FOR_IDENTITY
      )
    },
    setRoles() {
      this.userDefs.form.roleName['field-input'].optionItems = this.roleItems
    },
    setOldValue(form) {
      if (!Array.isArray(form.roleName.value)) {
        this.userDefs.form.roleName.value = []
      }
    },
    async getRoles() {
      try {
        const dataUrl = `${this.$store.state.APP_BASE_URL}${this.$store.state.API_IDENTITY_PREFIX}/Roles?applicationName=EprogImporter`
        const { data } = await this.$axios.get(`${dataUrl}`)
        this.roleItems = data
      } catch (e) {
        this.roleItems = []
      }
    },
    setPassword(id) {
      this.userId = id
      this.showChangePasswordModal = true
    },
    async changePassword(form) {
      const dataUrl = `${this.getBasePath()}/ChangePassword`
      try {
        const content = {
          userId: this.userId,
          password: form.password,
          confirmPassword: form.confirmPassword
        }
        await this.$axios.post(`${dataUrl}`, content)
      } catch (e) {
        let msg = ''
        if (e.respone) {
          msg = e.respone.data
        } else if (e.request) {
          msg = e.toJSON().message
        }
        this.$buefy.toast.open({
          message: msg,
          type: 'is-danger',
          queue: false
        })
      }
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Users",
    "userName": "User name",
    "roleName": "Role",
    "email": "Email",
    "editButton": "Edit",
    "addRole": "Add new role",
    "changPass": "Change password"
  },
  "es": {
    "cardTitle": "Usuarios",
    "userName": "Nombre de usuario",
    "roleName": "Rol",
    "email": "Correo",
    "editButton": "Editar",
    "addRole": "Añadir nuevo rol",
    "changPass": "Cambiar contraseña"
  }
}
</i18n>
