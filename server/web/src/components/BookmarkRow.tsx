import type { Bookmark } from '../types'
import { fullDate, hostOf, initialOf, timeAgo } from '../lib/format'

interface Props {
  bookmark: Bookmark
  inTrash: boolean
  onEdit: (b: Bookmark) => void
  onDelete: (b: Bookmark) => void
  onRestore: (b: Bookmark) => void
  onCopy: (url: string) => void
}

export function BookmarkRow({ bookmark: b, inTrash, onEdit, onDelete, onRestore, onCopy }: Props) {
  return (
    <li className="group flex flex-col gap-2 px-3 py-3 transition-colors hover:bg-[#fafafa] sm:px-4 md:flex-row md:items-center md:gap-x-4 md:gap-y-0">
      <div className="flex min-w-0 flex-1 items-start gap-3 md:items-center">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-black font-mono text-xs text-white">
          {initialOf(b.title, b.url)}
        </div>

        <div className="min-w-0 flex-1">
          <a
            href={b.url}
            target="_blank"
            rel="noreferrer"
            className="block truncate text-sm font-medium text-black hover:underline"
            title={b.title || b.url}
          >
            {b.title || hostOf(b.url)}
          </a>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-xs text-[#888]">
            <span className="truncate">{hostOf(b.url)}</span>
            {b.folder && <span className="text-[#bbb]">· {b.folder}</span>}
            <span className="text-[#bbb] md:hidden">·</span>
            <span className="text-[#999] md:hidden">{timeAgo(b.updated_at)}</span>
            {b.tags.length > 0 && (
              <span className="flex items-center gap-1 md:hidden">
                {b.tags.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="rounded bg-[#f0f0f0] px-1 py-0.2 text-[10px] text-[#666]"
                  >
                    #{t}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 桌面端标签展示 */}
      {b.tags.length > 0 && (
        <div className="hidden shrink-0 gap-1 md:flex">
          {b.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded border border-[#e5e5e5] bg-[#fafafa] px-1.5 py-0.5 font-mono text-[10px] text-[#666]"
            >
              {t}
            </span>
          ))}
          {b.tags.length > 3 && (
            <span className="font-mono text-[10px] text-[#999]">+{b.tags.length - 3}</span>
          )}
        </div>
      )}

      {/* 桌面端时间展示 */}
      <span
        className="hidden w-16 shrink-0 text-right font-mono text-[11px] text-[#999] md:block"
        title={fullDate(b.updated_at)}
      >
        {timeAgo(b.updated_at)}
      </span>

      {/* 移动端触控胶囊操作（直达、防误触、去除多余打开按钮） */}
      <div className="flex w-full items-center justify-end gap-2 pt-1 font-mono text-xs md:hidden">
        <button
          type="button"
          onClick={() => onCopy(b.url)}
          className="flex h-7 items-center justify-center rounded-md bg-[#f5f5f5] px-2.5 text-[#555] active:bg-[#e5e5e5]"
        >
          复制
        </button>
        {inTrash ? (
          <button
            type="button"
            onClick={() => onRestore(b)}
            className="flex h-7 items-center justify-center rounded-md bg-[#f5f5f5] px-2.5 text-[#555] active:bg-[#e5e5e5]"
          >
            恢复
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onEdit(b)}
              className="flex h-7 items-center justify-center rounded-md bg-[#f5f5f5] px-2.5 text-[#555] active:bg-[#e5e5e5]"
            >
              编辑
            </button>
            <button
              type="button"
              onClick={() => onDelete(b)}
              className="flex h-7 items-center justify-center rounded-md bg-[#f5f5f5] px-2.5 text-red-600 active:bg-red-50"
            >
              删除
            </button>
          </>
        )}
      </div>

      {/* 桌面端悬浮操作栏 */}
      <div className="ml-auto hidden shrink-0 items-center justify-end gap-x-3 font-mono text-[11px] uppercase tracking-wide text-[#999] opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 md:flex">
        <button onClick={() => window.open(b.url, '_blank', 'noopener')} className="py-1.5 hover:text-black">
          打开
        </button>
        <button onClick={() => onCopy(b.url)} className="py-1.5 hover:text-black">
          复制
        </button>
        {inTrash ? (
          <button onClick={() => onRestore(b)} className="py-1.5 hover:text-black">
            恢复
          </button>
        ) : (
          <>
            <button onClick={() => onEdit(b)} className="py-1.5 hover:text-black">
              编辑
            </button>
            <button onClick={() => onDelete(b)} className="py-1.5 hover:text-red-600">
              删除
            </button>
          </>
        )}
      </div>
    </li>
  )
}
