<template lang="pug">
q-drawer(
  :model-value="true"
  persistent
  :width="250"
  :overlay="false"
  behavior="desktop"
)
  q-list(padding)
    //- Tools
    q-item-label(header) {{ $t('tools.title') }}
    q-item(
      v-for="(item, index) in tools"
      :key="index"
      dark
      clickable
      v-ripple
      :active="appStore.tool === item.value"
      @click="appStore.tool = item.value"
      active-class="bg-primary text-white"
    )
      q-item-section(avatar)
        q-icon(:name="item.icon")
      q-item-section
        | {{ item.label }}
    q-separator(spaced)
    //- Actions
    q-item-label(header) {{ $t('actions.title') }}
    q-item(
      v-for="(item, index) in actions"
      :key="index"
      dark
      clickable
      v-ripple
      @click="item.action"
    )
      q-item-section(avatar)
        q-icon(:name="item.icon")
      q-item-section
        | {{ item.label }}
</template>

<script setup>
import { useAppStore } from 'stores/app'
import { useToolsStore } from 'src/stores/tools'
import { storeToRefs } from 'pinia'

const appStore = useAppStore()
const toolsStore = useToolsStore()
const { tools, actions } = storeToRefs(toolsStore)
</script>
