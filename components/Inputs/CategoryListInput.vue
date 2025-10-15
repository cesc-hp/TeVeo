<template>
  <tag-list-component
    v-model="localvalue"
    v-bind="$attrs"
    :data-url="dataUrl"
    :field="field"
    :horizontal="horizontal"
    :icon="icon"
    :is-required="isRequired"
    :is-autocomplete="true"
    :open-on-focus="openOnFocus"
    :append-to-body="true"
    :label-on-border="labelOnBorder"
    :label-inside="labelInside"
  >
    <template #extra-right-content>
      <b-button
        v-if="showButtonModal"
        :icon-left="iconButton"
        @click="showAddModal"
      ></b-button>
    </template>
  </tag-list-component>
</template>

<script>
import { DynamicForm } from 'premium-tesh-ui-lib'
export default {
  name: 'CategoryListInput',
  components: {},
  props: {
    value: {
      type: Array,
      default: () => []
    },
    horizontal: {
      type: Boolean,
      default: true
    },
    icon: {
      type: String,
      default: 'label'
    },
    isRequired: {
      type: Boolean,
      default: true
    },
    openOnFocus: {
      type: Boolean,
      default: true
    },
    allowDuplicates: {
      type: Boolean,
      default: false
    },
    field: {
      type: String,
      default: 'value'
    },
    dataUrl: {
      type: String,
      default: undefined
    },
    autocompleteData: {
      type: Array,
      default: () => []
    },
    appendToBody: {
      type: Boolean,
      default: false
    },
    customRule: {
      type: RegExp,
      default: undefined
    },
    labelInside: {
      type: Boolean,
      default: false
    },
    labelOnBorder: {
      type: Boolean,
      default: false
    },
    showButtonModal: {
      type: Boolean,
      default: false
    },
    iconButton: {
      type: String,
      default: 'tag-plus'
    },
    form: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      data: []
    }
  },
  computed: {
    localvalue: {
      get() {
        return this.value
      },
      set(val) {
        this.$emit('input', val)
      }
    }
  },
  methods: {
    showAddModal() {
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.form,
          isInModal: true,
          locale: this.$i18n.locale,
          cardTitle: this.$tc('categoryLabel'),
          cardSubtitle: this.$t('create', { element: '' }),
          cardWidth: 700,
          preventSubmit: false,
          closeOnSubmit: false,
          editionMode: false,
          submitUrl: this.dataUrl
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    }
  }
}
</script>
