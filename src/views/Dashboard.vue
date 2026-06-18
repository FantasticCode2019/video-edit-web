<template>
  <div class="p-6 space-y-6">
    <!-- Stats -->
    <div class="grid grid-cols-4 gap-4">
      <div class="bg-primary border border-secondary/50 rounded-xl p-4">
        <div class="text-slate-400 text-xs mb-1">项目总数</div>
        <div class="text-2xl font-bold">{{ projectStore.stats.total || 12 }}</div>
      </div>
      <div class="bg-primary border border-secondary/50 rounded-xl p-4">
        <div class="text-slate-400 text-xs mb-1">生成中</div>
        <div class="text-2xl font-bold text-cta">{{ projectStore.stats.generating || 3 }}</div>
      </div>
      <div class="bg-primary border border-secondary/50 rounded-xl p-4">
        <div class="text-slate-400 text-xs mb-1">已完成</div>
        <div class="text-2xl font-bold text-emerald-400">{{ projectStore.stats.completed || 8 }}</div>
      </div>
      <div class="bg-primary border border-secondary/50 rounded-xl p-4">
        <div class="text-slate-400 text-xs mb-1">导出次数</div>
        <div class="text-2xl font-bold">{{ projectStore.stats.exported || 24 }}</div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div>
      <h2 class="font-semibold text-lg mb-3">快捷入口</h2>
      <div class="grid grid-cols-3 gap-4">
        <router-link to="/creation-wizard" class="bg-primary border border-secondary/50 hover:border-cta rounded-xl p-5 text-left transition-all group">
          <span class="w-8 h-8 text-cta mb-3 block" v-html="icons.wand"></span>
          <div class="font-semibold mb-1">新建 AI 视频</div>
          <div class="text-xs text-slate-400">从创意到成片，AI 全流程辅助</div>
        </router-link>
        <router-link to="/smart-editing" class="bg-primary border border-secondary/50 hover:border-cta rounded-xl p-5 text-left transition-all group">
          <span class="w-8 h-8 text-cta mb-3 block" v-html="icons.film"></span>
          <div class="font-semibold mb-1">导入素材剪辑</div>
          <div class="text-xs text-slate-400">上传素材，AI 智能剪辑成片</div>
        </router-link>
        <router-link to="/creation-wizard" class="bg-primary border border-secondary/50 hover:border-cta rounded-xl p-5 text-left transition-all group">
          <span class="w-8 h-8 text-cta mb-3 block" v-html="icons.layout"></span>
          <div class="font-semibold mb-1">使用模板生成</div>
          <div class="text-xs text-slate-400">选择行业模板，快速出片</div>
        </router-link>
      </div>
    </div>

    <!-- Recent Projects -->
    <div>
      <div class="flex items-center justify-between mb-3">
        <h2 class="font-semibold text-lg">最近项目</h2>
        <router-link to="/project-center" class="text-sm text-cta hover:underline">查看全部</router-link>
      </div>
      <div class="grid grid-cols-4 gap-4">
        <ProjectCard
          v-for="project in recentProjects"
          :key="project.id"
          :project="project"
          @click="$router.push('/creation-wizard')"
        />
      </div>
    </div>

    <!-- Template Recommendations -->
    <div>
      <h2 class="font-semibold text-lg mb-3">推荐模板</h2>
      <div class="grid grid-cols-5 gap-3">
        <div
          v-for="tpl in templates"
          :key="tpl.name"
          class="bg-primary border border-secondary/50 hover:border-cta/50 rounded-xl p-3 text-center cursor-pointer transition-all"
          @click="$router.push('/creation-wizard')"
        >
          <div class="h-16 bg-secondary rounded-lg mb-2 flex items-center justify-center">
            <span class="w-6 h-6 text-slate-500 block" v-html="icons.play"></span>
          </div>
          <div class="text-xs font-medium">{{ tpl.name }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useProjectStore } from '@/stores/project'
import ProjectCard from '@/components/cards/ProjectCard.vue'
import { icons } from '@/icons'

const projectStore = useProjectStore()

const recentProjects = ref([
  { id: 'proj_001', title: '职场沟通技巧', status: 'generating', aspectRatio: '9:16', duration: 45, createdAt: '2026-06-02T08:30:00Z' },
  { id: 'proj_002', title: '产品种草-护肤精华', status: 'exported', aspectRatio: '9:16', duration: 60, createdAt: '2026-06-01T16:20:00Z' },
  { id: 'proj_003', title: 'AI 工具深度测评', status: 'draft', aspectRatio: '16:9', duration: 0, createdAt: '2026-06-02T09:00:00Z' },
  { id: 'proj_004', title: '品牌宣传-夏季新品', status: 'completed', aspectRatio: '9:16', duration: 30, createdAt: '2026-05-25T18:00:00Z' },
])

const templates = [
  { name: '知识科普' }, { name: '产品种草' }, { name: '剧情反转' }, { name: '口播测评' }, { name: '企业宣传' },
]

onMounted(() => projectStore.fetchProjects())
</script>
