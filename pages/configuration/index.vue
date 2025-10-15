<template>
  <div>
    <section class="section is-main-section">
      <b-loading
        :is-full-page="false"
        :active.sync="isLoadingElement"
        :can-cancel="false"
      ></b-loading>

      <span>{{ $config.baseURL }}</span>

      <div v-if="!isLoadingElement">
        <card-form-submit-component
          v-for="(card, key) in form"
          :key="key"
          :card-title="card.title"
          :submit-url="card.submitUrl"
          :submit-disabled="systemIsReadOnlyState"
          :form="card.form"
          locale="es"
        />
      </div>
    </section>
  </div>
</template>

<script>
import {
  NumberComponent,
  CardSubmitButton,
  ColorPicker,
  SelectComponent,
  TextComponent
} from 'premium-tesh-ui-lib'
// import ColorPicker from '@/components/ColorPicker'

export default {
  name: 'Configuration',
  meta: { requiresAdmin: true },
  components: {},
  data() {
    return {
      isLoadingElement: false,
      form: {
        TimelineElements: {
          title: this.$t('timelineElements'),
          submitUrl: '/Configuration',
          form: {
            AudioColor: {
              type: ColorPicker,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('colorLabel', { field: this.$t('audio') })
              }
            },
            VideoColor: {
              type: ColorPicker,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('colorLabel', { field: this.$t('video') })
              }
            },
            ImageColor: {
              type: ColorPicker,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('colorLabel', { field: this.$t('image') })
              }
            },
            TextColor: {
              type: ColorPicker,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('colorLabel', { field: this.$t('text') })
              }
            }
          }
        },
        BasicElementTypes: {
          title: this.$t('basicElementTypes'),
          submitUrl: '/Configuration',
          form: {
            AudioCode: {
              type: TextComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('codeLabel', { field: this.$t('audio') })
              }
            },
            VideoCode: {
              type: TextComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('codeLabel', { field: this.$t('video') })
              }
            },
            ImageCode: {
              type: TextComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('codeLabel', { field: this.$t('image') })
              }
            },
            TextCode: {
              type: TextComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('codeLabel', { field: this.$t('text') })
              }
            }
          }
        },
        PersonReadingSpeed: {
          title: this.$t('readSpeeds'),
          submitUrl: '/Configuration',
          form: {
            FastReading: {
              type: NumberComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('FastReading')
              },
              render: (v) => {
                return parseInt(v)
              },
              save: (v) => {
                return v.toString()
              }
            },
            NormalReading: {
              type: NumberComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('NormalReading')
              },
              render: (v) => {
                return parseInt(v)
              },
              save: (v) => {
                return v.toString()
              }
            },
            SlowReading: {
              type: NumberComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('SlowReading')
              },
              render: (v) => {
                return parseInt(v)
              },
              save: (v) => {
                return v.toString()
              }
            },
            DefaultReading: {
              type: SelectComponent,
              value: '',
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('defaultRead'),
                expanded: true,
                optionItems: [],
                optionId: 'id',
                optionName: 'name'
              }
            }
          }
        }
      }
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
    systemIsReadOnlyState() {
      return this.$store.state.systemReadOnlyState
    }
  },
  mounted() {
    this.loadRadingSpeeds()
    this.loadAsyncData()
    this.updateSystemReadOnlyState()
  },
  methods: {
    async loadAsyncData() {
      try {
        this.isLoadingElement = true
        const { data } = await this.$axios.get('/Configuration')
        if (data) {
          for (const card in this.form) {
            for (const key in this.form[card].form) {
              this.form[card].form[key].value = this.form[card].form[key].render
                ? this.form[card].form[key].render(data[key])
                : data[key]
            }
          }
        }
        this.isLoadingElement = false
      } catch (e) {
        this.isLoadingElement = false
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
    },
    updateSystemReadOnlyState() {
      Object.keys(this.form).forEach((item) => {
        Object.keys(this.form[item].form).forEach((innerItem) => {
          this.form[item].form[innerItem]['field-input'].disabled =
            this.systemIsReadOnlyState
          if (this.form[item].form[innerItem].type === NumberComponent) {
            this.form[item].form[innerItem]['field-input'].controls =
              !this.systemIsReadOnlyState
          }
          if (this.form[item].form[innerItem].type === CardSubmitButton) {
            this.form[item].form[innerItem]['field-input'].isDisabled =
              this.systemIsReadOnlyState
          }
        })
      })
    },
    loadRadingSpeeds() {
      this.$axios
        .get('/Configuration/ReadingSpeed')
        .then((response) => {
          response.data.forEach((item) => {
            item.name = this.$t(item.key)
          })
          this.form.PersonReadingSpeed.form.DefaultReading[
            'field-input'
          ].optionItems = response.data
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError', { error }),
            type: 'is-danger'
          })
        })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "timelineElements": "Timeline Elements",
    "colorLabel": "{field} element color:",
    "codeLabel": "{field} element code:",
    "readSpeeds": "Person Read Speeds",
    "defaultRead": "Default Reading Speed",
    "basicElementTypes": "Basic Element Types"
  },
  "es": {
    "timelineElements": "Elementos de la Línea Temporal",
    "colorLabel": "Color del elemento {field}:",
    "codeLabel": "Código del elemento {field}:",
    "readSpeeds": "Velocidades de Lectura",
    "defaultRead": "Velocidad de Lectura Sistema",
    "basicElementTypes": "Tipos de Elementos Básicos"
  }
}
</i18n>
