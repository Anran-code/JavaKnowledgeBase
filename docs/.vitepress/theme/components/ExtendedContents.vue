<script setup>
import {computed} from 'vue'
import chapters from '../extended-lessons.json'
const props=defineProps({chapter:{type:String,required:true}})
const current=computed(()=>chapters[props.chapter])
</script>
<template>
  <div v-if="current">
    <div class="section-title"><h2>本章阅读路线</h2><span>{{current.lessons.length}} 个小节 · 对照原笔记与源码</span></div>
    <div class="lesson-list"><a v-for="(lesson,i) in current.lessons" :key="lesson.slug" :href="'/' + chapter + '/' + lesson.slug" class="lesson-row"><span class="lesson-num">{{String(i+1).padStart(2,'0')}}</span><div><h3>{{lesson.title}}</h3><p>{{lesson.description}}</p></div></a></div>
  </div>
</template>
