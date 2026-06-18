<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-1">特效包装</h2>
    <p class="text-sm text-slate-400 mb-6">模板化包装、滤镜调色、转场和动态贴纸</p>

    <div class="grid grid-cols-4 gap-4 mb-8">
      <div v-for="(pkg, i) in packages" :key="i"
        class="bg-primary border rounded-xl p-4 text-center cursor-pointer transition-all"
        :class="selectedPackage === i ? 'border-cta' : 'border-secondary/50 hover:border-cta'"
        @click="selectedPackage = i"
      >
        <div class="h-20 bg-secondary rounded-lg mb-3 flex items-center justify-center text-xs text-slate-400">{{ pkg.name }}</div>
        <div class="text-sm font-medium">{{ pkg.name }}包装</div>
        <div class="text-[10px] text-slate-500 mt-1">{{ pkg.desc }}</div>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-6">
      <div class="bg-primary border border-secondary/50 rounded-xl p-5">
        <h3 class="font-semibold mb-4">滤镜调色</h3>
        <div class="grid grid-cols-4 gap-2">
          <div v-for="f in filters" :key="f.name" class="bg-secondary rounded-lg p-2 text-center cursor-pointer border border-transparent hover:border-cta transition-colors">
            <div class="h-10 rounded mb-1" :class="f.color"></div><span class="text-[10px]">{{ f.name }}</span>
          </div>
        </div>
      </div>

      <div class="bg-primary border border-secondary/50 rounded-xl p-5">
        <h3 class="font-semibold mb-4">转场与片头片尾</h3>
        <div class="space-y-3 text-sm">
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" class="accent-cta" checked>自动插入转场</label>
          <div><label class="text-xs text-slate-500">默认转场</label>
            <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>硬切</option><option>淡入淡出</option><option>闪白</option><option>缩放</option><option>推拉</option></select>
          </div>
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" class="accent-cta" checked>添加片头</label>
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" class="accent-cta" checked>添加片尾（关注引导）</label>
          <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" class="accent-cta">添加品牌水印</label>
        </div>
      </div>

      <div class="bg-primary border border-secondary/50 rounded-xl p-5">
        <h3 class="font-semibold mb-4">动态贴纸</h3>
        <div class="space-y-2">
          <label class="flex items-center gap-3 cursor-pointer text-sm"><input type="checkbox" class="accent-cta" checked>箭头标注</label>
          <label class="flex items-center gap-3 cursor-pointer text-sm"><input type="checkbox" class="accent-cta">重点标注框</label>
          <label class="flex items-center gap-3 cursor-pointer text-sm"><input type="checkbox" class="accent-cta">表情贴纸</label>
          <label class="flex items-center gap-3 cursor-pointer text-sm"><input type="checkbox" class="accent-cta">产品标签</label>
        </div>
      </div>

      <div class="bg-primary border border-secondary/50 rounded-xl p-5">
        <h3 class="font-semibold mb-4">封面生成</h3>
        <p class="text-xs text-slate-400 mb-3">基于标题、人物和品牌色自动生成多版本封面</p>
        <button class="bg-secondary hover:bg-[#2D2A5E] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer">生成封面</button>
      </div>
    </div>

    <button @click="handleApply" class="mt-6 bg-cta hover:bg-[#BE123A] text-white font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer">应用包装模板</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from '@/composables/useToast'
const { addToast } = useToast()
const selectedPackage = ref(0)

const packages = [
  { name: '知识科普', desc: '蓝白配色 · 标题条 · 箭头标注' },
  { name: '产品种草', desc: '暖色调 · 产品标签 · 动态贴纸' },
  { name: '剧情反转', desc: '对比色 · 闪白转场 · 情绪标签' },
  { name: '企业宣传', desc: '品牌色 · Logo片头 · 专业滤镜' },
]

const filters = [
  { name: '原始', color: 'bg-slate-500' }, { name: '电影感', color: 'bg-amber-700' },
  { name: '清新', color: 'bg-cyan-700' }, { name: '科技', color: 'bg-blue-700' },
  { name: '复古', color: 'bg-orange-800' }, { name: '暖色', color: 'bg-red-800' },
  { name: '黑白', color: 'bg-stone-500' }, { name: '自然', color: 'bg-emerald-800' },
]

async function handleApply() {
  addToast('info', '正在应用包装模板...')
  await new Promise(r => setTimeout(r, 2000))
  addToast('success', '包装模板已应用')
}
</script>
