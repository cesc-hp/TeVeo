<template>
  <section class="tabs-component">
    <card-component
      :icon="cardIcon"
      :title="cardTitle"
      :title-class="cardTitleClass"
      :is-in-modal="isInModal"
      :modal-width="cardWidth"
      :class="cardCustomClass"
      class="no-footer"
    >
      <b-tabs position="is-centered" class="block">
        <b-tab-item v-for="item in tabs" :key="item.id" :label="item.label">
          <div v-if="action === 'share' && item.id === 0">
            <content-channel
              :is-readonly="true"
              :checkable="true"
              :is-in-modal="true"
              class="none-header-border"
              @channels-to-share="emitCChannel"
            />
          </div>
          <div v-if="action === 'share' && item.id === 1">
            <DynamicForm
              :is-in-modal="false"
              :locale="$i18n.locale"
              :form="shareUserForm"
              :vbtn="vbtnShare"
              class="border-less"
              @form-saved="(data) => $emit('form-saved', data)"
              @form-close="$emit('close')"
            ></DynamicForm>
          </div>
          <div v-if="action === 'association' && item.id === 0">
            <DynamicForm
              :is-in-modal="false"
              :locale="$i18n.locale"
              :form="PublicationForm"
              :vbtn="vbtnAssoc"
              :submit-url="`/contentchannel/${contentChannelId}/Publication`"
              class="border-less"
              @form-saved="(data) => $emit('form-saved', data)"
              @form-close="$emit('close')"
            ></DynamicForm>
          </div>
          <div v-if="action === 'association' && item.id === 1">
            <DynamicForm
              :is-in-modal="false"
              :locale="$i18n.locale"
              :form="streamTargetsForm"
              :vbtn="vbtnAssoc"
              :submit-url="`/contentchannel/${contentChannelId}/StreamTargetLocal`"
              class="border-less"
              @form-saved="(data) => $emit('form-saved', data)"
              @form-close="$emit('close')"
            ></DynamicForm>
          </div>
        </b-tab-item>
      </b-tabs>
    </card-component>
  </section>
</template>

<script>
import { DynamicForm, TagListComponent } from 'premium-tesh-ui-lib'
import ContentChannel from '~/pages/contentChannel/index.vue'
import publicationMixin from '~/mixins/publicationMixin'
import streamedContentsMixin from '~/mixins/streamedContentsMixin'

export default {
  name: 'TabsComponent',
  components: {
    DynamicForm,
    ContentChannel
  },
  mixins: [publicationMixin, streamedContentsMixin],
  props: {
    isInModal: { type: Boolean, default: true },
    cardIcon: { type: String, default: '' },
    cardTitle: { type: String, default: '' },
    cardTitleClass: { type: String, default: 'is-size-4' },
    cardSubtitleClass: { type: String, default: 'is-size-5' },
    editionMode: { type: Boolean, default: false },
    cardWidth: { type: Number, default: 400 },
    cardCustomClass: { type: String, default: '' },
    tabs: {
      type: Array,
      default: null
    },
    action: { type: String, default: '' },
    value: {
      type: [Object, String],
      default: () => {}
    },
    contentChannelId: { type: String, default: '' },
    media: { type: Object, default: null }
  },
  data() {
    return {
      shareUserForm: {
        users: {
          type: TagListComponent,
          default: [],
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('users'),
            placeholder: this.$t('placeholder', {
              key: this.$t('users')
            }),
            dataUrl: '/User',
            appendToBody: true,
            isAutocomplete: true,
            field: 'userName',
            openOnFocus: false,
            isRequired: false
          },
          render: (v) => {
            // const cats = []
            // console.log('esto es v: ' + v)
            // if (v !== undefined && v !== null) {
            //   v.userAccountInfoRespDTOs.forEach((item) =>
            //     cats.push({
            //       userName: item.userName
            //     })
            //   )
            // }
            return v || []
          },
          save: (v) => {
            // const cats = []
            // if (v !== null) {
            //   v.userAccountInfoRespDTOs.forEach((item) =>
            //     cats.push({ username: item.userName })
            //   )
            // }
            return v || []
          }
        }
      },
      vbtnShare: {
        close: {
          icon: 'close',
          label: this.$t('closeButton'),
          props: {
            outlined: true
          },
          show: true
        },
        save: {
          icon: 'share',
          label: this.$t('share'),
          props: {
            type: 'is-info is-light',
            outlined: true
          },
          show: true
        }
      },
      vbtnAssoc: {
        close: {
          icon: 'close',
          label: this.$t('closeButton'),
          props: {
            outlined: true
          },
          show: true
        },
        save: {
          icon: 'vector-combine',
          label: this.$t('associationLabel'),
          props: {
            type: 'is-info is-light',
            outlined: true
          },
          show: true
        }
      }
    }
  },
  computed: {},
  created() {
    this.PublicationForm.mediaId.default = this.media
    this.streamTargetsForm.videoStreamId.default = this.media
  },
  methods: {
    emitCChannel(val) {
      this.$emit('share-cChannel', val)
      this.$emit('close')
    }
  }
}
</script>
