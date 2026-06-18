<template>
  <div class="p-6">
    <h2 class="text-xl font-bold mb-1">导出分发</h2>
    <p class="text-sm text-slate-400 mb-6">配置导出规格、平台版本和分发方式</p>

    <div class="grid grid-cols-3 gap-6">
      <div class="col-span-2 space-y-6">
        <div class="bg-primary border border-secondary/50 rounded-xl p-6">
          <h3 class="font-semibold mb-4">导出规格</h3>
          <div class="grid grid-cols-3 gap-4">
            <div><label class="text-xs text-slate-500">比例</label>
              <select v-model="config.aspectRatio" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>9:16 竖屏</option><option>16:9 横屏</option><option>1:1 方形</option></select>
            </div>
            <div><label class="text-xs text-slate-500">分辨率</label>
              <select v-model="config.resolution" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>1080p</option><option>4K</option><option>720p</option></select>
            </div>
            <div><label class="text-xs text-slate-500">帧率</label>
              <select v-model="config.fps" class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>30fps</option><option>24fps</option><option>60fps</option></select>
            </div>
            <div><label class="text-xs text-slate-500">编码</label>
              <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>H.264</option><option>H.265</option></select>
            </div>
            <div><label class="text-xs text-slate-500">码率</label>
              <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>10 Mbps</option><option>20 Mbps</option><option>50 Mbps</option></select>
            </div>
            <div><label class="text-xs text-slate-500">音频响度</label>
              <select class="w-full bg-surface border border-secondary/50 rounded-lg px-3 py-2 text-sm mt-1"><option>-14 LUFS</option><option>-16 LUFS</option></select>
            </div>
          </div>
          <div class="mt-4 flex gap-3">
            <label class="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" class="accent-cta" checked>烧录字幕</label>
            <label class="flex items-center gap-2 text-sm cursor-pointer"><input type="checkbox" class="accent-cta">添加水印</label>
          </div>
        </div>

        <div class="bg-primary border border-secondary/50 rounded-xl p-6">
          <h3 class="font-semibold mb-4">多平台版本</h3>
          <div class="grid grid-cols-2 gap-3">
            <label v-for="p in platforms" :key="p.name"
              class="flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors"
              :class="p.checked ? 'border-cta' : 'border-secondary/50 hover:border-cta'"
            >
              <input type="checkbox" class="accent-cta" v-model="p.checked">
              <div><div class="text-sm font-medium">{{ p.name }}</div><div class="text-xs text-slate-400">{{ p.desc }}</div></div>
            </label>
          </div>
        </div>

        <button @click="handleExport" class="bg-cta hover:bg-[#BE123A] text-white font-medium px-8 py-3 rounded-lg transition-colors cursor-pointer">开始导出</button>
      </div>

      <div class="bg-primary border border-secondary/50 rounded-xl p-5">
        <h3 class="font-semibold mb-4">导出队列</h3>
        <div class="space-y-3">
          <div class="bg-emerald-900/20 border border-emerald-900/30 rounded-lg p-3">
            <div class="text-sm font-medium">职场沟通技巧_抖音版</div>
            <div class="text-xs text-slate-400 mt-1">9:16 · 1080p · H.264</div>
            <div class="flex items-center gap-2 mt-2">
              <div class="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden"><div class="h-full bg-emerald-400 rounded-full w-full"></div></div>
              <span class="text-[10px] text-emerald-400">完成</span>
            </div>
          </div>
          <div class="bg-secondary/20 border border-secondary/50 rounded-lg p-3">
            <div class="text-sm font-medium">职场沟通技巧_剪映工程</div>
            <div class="text-xs text-slate-400 mt-1">剪映工程包</div>
            <div class="flex items-center gap-2 mt-2">
              <div class="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden"><div class="h-full bg-cta rounded-full shimmer w-[60%]"></div></div>
              <span class="text-[10px] text-cta">处理中</span>
            </div>
          </div>
        </div>

        <h3 class="font-semibold text-sm text-slate-400 mt-6 mb-3">导出记录</h3>
        <div class="space-y-2 text-sm">
          <div class="flex items-center justify-between py-2 border-b border-secondary/30">
            <div><div class="text-sm">产品测评_V2_最终版</div><div class="text-xs text-slate-500">2026-06-01 14:30</div></div>
            <button class="text-cta text-xs hover:underline cursor-pointer">下载</button>
          </div>
          <div class="flex items-center justify-between py-2 border-b border-secondary/30">
            <div><div class="text-sm">知识科普_3分钟版</div><div class="text-xs text-slate-500">2026-05-30 09:15</div></div>
            <button class="text-cta text-xs hover:underline cursor-pointer">下载</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ExportAPI } from '@/api'
import { useToast } from '@/composables/useToast'

const { addToast } = useToast()

const config = reactive({ aspectRatio: '9:16 竖屏', resolution: '1080p', fps: '30fps', exportType: 'mp4' })

const platforms = reactive([
  { name: '抖音版', desc: '9:16, 30fps, H.264', checked: true },
  { name: '小红书版', desc: '1:1/3:4, 30fps', checked: false },
  { name: 'B站版', desc: '16:9, 30fps, H.264', checked: false },
  { name: '视频号版', desc: '9:16, 30fps', checked: false },
])

async function handleExport() {
  addToast('info', '导出任务已加入队列')
  await ExportAPI.exportMp4(config)
  addToast('success', '导出完成')
}
</script>
