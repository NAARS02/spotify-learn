import { useState } from 'react'
import { useNavigate } from 'react-router'
import { TopBar } from '../../components/shell/TopBar'
import { CheckIcon, LockIcon } from '../../components/ui/icons'
import { Button, Chip, Meta } from '../../components/ui/primitives'
import { inviteLink } from '../../data/groups'
import { learnSongs } from '../../data/songs'
import { useT } from '../../i18n'
import { useApp } from '../../store/useApp'
import { useToast } from '../../store/useToast'

export function CreateGroup() {
  const t = useT()
  const navigate = useNavigate()
  const currentSongId = useApp((s) => s.learn.currentSongId)
  const createGroup = useApp((s) => s.createGroup)
  const pushToast = useToast((s) => s.push)

  const [name, setName] = useState('')
  const [songId, setSongId] = useState(currentSongId ?? learnSongs[0].id)
  const [copied, setCopied] = useState(false)

  const link = inviteLink('new')

  function copy() {
    // Clipboard access can be blocked; the link is visible either way.
    try {
      void navigator.clipboard?.writeText(link)
    } catch {
      /* ignore */
    }
    setCopied(true)
    pushToast(t('groups.new.copied'))
  }

  return (
    <div className="flex min-h-full flex-col">
      <TopBar title={t('groups.new.title')} />

      <div className="px-4">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-semibold">{t('groups.new.name')}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('groups.new.namePlaceholder')}
            className="h-12 w-full rounded bg-surface2 px-3 text-[15px] outline-none placeholder:text-muted focus:ring-2 focus:ring-white/60"
          />
        </label>

        <p className="mb-2 mt-6 text-[13px] font-semibold">{t('groups.new.song')}</p>
        <div className="flex flex-wrap gap-2">
          {learnSongs.map((song) => (
            <Chip key={song.id} active={songId === song.id} onClick={() => setSongId(song.id)}>
              {song.title}
            </Chip>
          ))}
        </div>

        <p className="mb-2 mt-7 text-[13px] font-semibold">{t('groups.new.invite')}</p>
        <div className="flex items-center gap-3 rounded-lg bg-surface p-4">
          <span className="min-w-0 flex-1 truncate text-[13px] text-muted">{link}</span>
          <button
            onClick={copy}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/40 px-3 py-1.5 text-[12px] font-semibold"
          >
            {copied && <CheckIcon className="size-3.5 text-green" />}
            {copied ? t('groups.new.copied') : t('groups.new.copy')}
          </button>
        </div>
        <Meta className="mt-2 flex items-start gap-1.5">
          <LockIcon className="mt-0.5 size-3.5 shrink-0" />
          {t('groups.new.linkNote')}
        </Meta>
      </div>

      <div className="mt-auto px-4 pb-7 pt-8">
        <Button
          full
          disabled={name.trim().length === 0}
          onClick={() => {
            const id = createGroup({ name: name.trim(), songId })
            pushToast(t('groups.created'))
            navigate(`/learn/groups/${id}`, { replace: true })
          }}
        >
          {t('groups.new.done')}
        </Button>
      </div>
    </div>
  )
}
