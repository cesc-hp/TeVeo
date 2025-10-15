<template>
  <ValidationProvider
    v-slot="{ errors, valid, untouched }"
    :name="$attrs.name || $attrs.label"
    :rules="rules"
    :mode="validationMode"
  >
    <b-field
      v-bind="$attrs"
      :label-position="labelPos"
      :horizontal="horizontal"
      :label="$attrs.name || $attrs.label"
      :type="inputType(errors, untouched, valid)"
      :message="errors"
      :custom-class="$attrs.customClass"
      class="autocomplete-input"
      :class="{
        'has-tooltip': $attrs.tooltip
      }"
    >
      <template #label><slot name="input-label" /></template>
      <b-autocomplete
        ref="autocomplete"
        v-model="innerValue"
        v-bind="$attrs"
        :data="filteredDataArray"
        :keep-first="keepFirst"
        :open-on-focus="openOnFocus"
        :placeholder="$attrs.placeholder"
        :selectable-header="allowAdd"
        :select-on-click-outside="true"
        :field="optionName"
        :check-infinite-scroll="checkInfiniteScroll"
        :loading="isFetching"
        :clearable="showClearIcon"
        :append-to-body="true"
        @typing="getAsyncData"
        @select="(option) => (selected = option)"
        @select-header="addNewItem"
        @infinite-scroll="(text) => getAsyncData(text, true)"
      >
        <template v-if="allowAdd" #header>
          <a class="add-option" @click.stop="addNewItem"
            ><span> {{ tr('addNew') }} </span></a
          >
        </template>
        <template #empty>
          <div class="no-data">
            <b-icon icon="emoticon-sad-outline" custom-size="mdi-48px" />
            <span>{{ tr('noData') }}</span>
          </div>
        </template>
      </b-autocomplete>
      <p class="control">
        <slot name="extra-right-content" class="column __extra" />
      </p>
    </b-field>
  </ValidationProvider>
</template>

<script>
import Vue from 'vue'
import VueI18n from 'vue-i18n'
import { ValidationProvider, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import messages from '../messages'

Vue.use(VueI18n)

const i18n = new VueI18n({
  locale: 'en',
  fallbackLocale: 'en',
  vueI18nLoader: true,
  silentTranslationWarn: true,
  silentFallbackWarn: true,
  messages
})

export default {
  name: 'AutocompleteInput',
  components: {
    ValidationProvider
  },
  props: {
    // Locale string {en, es ...} for display language on component
    locale: {
      type: String,
      default: 'en'
    },
    isRequired: {
      type: Boolean,
      default: true
    },
    items: {
      type: Array,
      default: () => []
    },
    dataUrl: {
      type: String,
      default: undefined
    },
    optionName: {
      type: String,
      default: undefined
    },
    optionId: {
      type: String,
      default: undefined
    },
    searchParam: {
      type: String,
      default: 'SearchText'
    },
    openOnFocus: {
      type: Boolean,
      default: false
    },
    allowAdd: {
      type: Boolean,
      default: true
    },
    keepFirst: {
      type: Boolean,
      default: false
    },
    checkInfiniteScroll: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    value: {
      type: null,
      default: null
    },
    horizontal: {
      type: Boolean,
      default: true
    },
    labelInside: {
      type: Boolean,
      default: false
    },
    labelOnBorder: {
      type: Boolean,
      default: false
    },
    validationMode: {
      type: String,
      default: 'aggressive'
    },
    hideValidation: {
      type: Boolean,
      default: false
    },
    customRule: {
      type: String,
      default: undefined
    },
    showClearIcon: {
      type: Boolean,
      default: false
    },
    addNewItem: {
      type: Function,
      default: () => {}
    },
    // Determines the list debounce (a time between the input event and a function execution).
    debounce: {
      type: Number,
      default: 500
    }
  },
  data() {
    return {
      data: [],
      innerValue: '',
      selected: null,
      isFetching: false
    }
  },
  computed: {
    rules() {
      if (this.customRule) {
        const rules = {
          required: this.isRequired,
          custom: this.customRule
        }
        return rules
      }
      return this.isRequired ? 'required' : ''
    },
    filteredDataArray() {
      return this.dataUrl
        ? this.data
        : this.data.filter((option) => {
            return this.optionName
              ? option[this.optionName]
                  .toString()
                  .toLowerCase()
                  .includes(this.innerValue.toLowerCase())
              : option
                  .toString()
                  .toLowerCase()
                  .includes(this.innerValue.toLowerCase())
          })
    },
    labelPos() {
      if (this.labelInside) {
        return 'inside'
      } else if (this.labelOnBorder) {
        return 'on-border'
      }
      return ''
    }
  },
  watch: {
    // Handles internal model changes.
    selected(newVal) {
      this.innerValue =
        newVal && typeof newVal === 'object'
          ? newVal[this.optionName] || newVal.name
          : newVal
      this.$emit('input', newVal)
    },
    // Handles external model changes.
    value(newVal) {
      this.selected = newVal
    },
    isLoading(newVal) {
      this.isFetching = newVal
    },
    items(newVal) {
      this.data = newVal
    }
  },
  created() {
    i18n.locale = this.locale
    this.data = this.items
    this.innerValue =
      this.value && typeof this.value === 'object'
        ? this.value[this.optionName]
        : this.value
    extend('required', {
      ...required,
      message: `{_field_} ${i18n.t('required')}`
    })
    // Load initial items
    if (this.openOnFocus) this.getAsyncData(this.innerValue, true)
  },
  methods: {
    tr(key, param = null) {
      return i18n.t(key, param)
    },
    tc(key, param = null) {
      return `${i18n.tc(key, param === 1 ? 1 : param, {
        count: param
      })}`
    },
    inputType(errors, untouched, valid) {
      if (this.hideValidation) return undefined
      else
        return {
          'is-danger': errors[0],
          '': untouched,
          'is-success': valid
          //   'is-success': this.inputIsSuccess(valid, this.innerValue)
        }
    },
    getAsyncData(text, loadMore = false) {
      if (this.dataUrl && (this.optionName || this.searchParam || loadMore)) {
        // Put an await time between requests
        if (!this.isFetching) {
          this.isFetching = true
          setTimeout(() => {
            // String update
            if (this.innerValue !== text) {
              // this.innerValue = text
              this.data = []
              this.page = 1
              this.totalPages = 1
            }
            // String cleared
            if (text && !text.length && !loadMore) {
              this.data = []
              this.page = 1
              this.totalPages = 1
              this.isFetching = false
              return
            }
            // Reached last page
            if (this.page > this.totalPages) {
              this.isFetching = false
              return
            }
            // Initialize the URL to add filters or search criteria
            let url = this.dataUrl

            if (this.optionName && text) {
              const temp = url.split('?Filters=')
              url =
                temp[0] +
                `?Filters=${this.optionName}|${this.optionId}@=${text}` +
                `${temp[1] ? ',' + temp[1] : ''}`
            } else if (this.searchParam && text) {
              const temp = url.split('?')
              url =
                temp[0] +
                `?${this.searchParam}=${text}` +
                `${temp[1] ? '&' + temp[1] : ''}`
            }
            this.$axios
              .get(url)
              .then(({ data }) => {
                if (loadMore) {
                  data.results.forEach((item) => this.data.push(item))

                  this.page++
                } else this.data = data.results
                this.totalPages = data.totalPages
              })
              .catch((error) => {
                throw error
              })
              .finally(() => {
                this.isFetching = false
              })
          }, this.debounce)
        }
      }
    }
  }
}
</script>
