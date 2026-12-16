import { Typography } from '@gdg/wowds'
import { StarIcon } from '@gdg/wowds/icon'
import type { PartStudy } from '../../types/partStudy'
import { getPartName, type PartName } from './partType'

const PART_COLORS: Record<PartName, { title: string; background: string; number: string }> = {
  FRONTEND: {
    title: 'text-core-blue-500',
    background: 'bg-core-blue-25',
    number: 'text-core-blue-100',
  },
  BACKEND: {
    title: 'text-core-green-500',
    background: 'bg-core-green-25',
    number: 'text-core-green-100',
  },
  AI: {
    title: 'text-core-red-500',
    background: 'bg-core-red-25',
    number: 'text-core-red-100',
  },
}

interface PartCardContentProps {
  part: PartStudy
  availableParts: PartStudy[]
  onSelectPart: (part: PartName) => void
}

function PartIntroductionCard({ part, availableParts, onSelectPart }: PartCardContentProps) {
  const partName = getPartName(part.partType)
  const colors = PART_COLORS[partName]
  const imageBaseUrl = `${window.location.origin}${import.meta.env.BASE_URL}`
  const thumbnailUrl = new URL(part.thumbnailUrl, imageBaseUrl).toString()

  return (
    <section className="flex flex-col gap-5">
      <div className="flex w-full xl:w-full items-center justify-between xs:gap-3 xs:flex-col">
        <Typography as="h2" variant="title2.2" isEn className={`${colors.title} xs:text-[20px]!`}>
          {partName}
        </Typography>

        <div className="flex items-center rounded-full border border-gray-200 p-1.5">
          {availableParts.map((availablePart) => {
            const availablePartName = getPartName(availablePart.partType)
            const isSelected = part.partId === availablePart.partId

            return (
              <button
                key={availablePart.partId}
                type="button"
                onClick={() => onSelectPart(availablePartName)}
                aria-pressed={isSelected}
                className={`rounded-full px-3 py-1.5 border-gray-200 cursor-pointer ${
                  isSelected ? 'bg-primary text-white' : 'text-grayscale-500'
                }`}
              >
                <Typography
                  as="span"
                  variant="body2.3"
                  className={isSelected ? 'text-white' : 'text-grayscale-500'}
                >
                  {availablePartName}
                </Typography>
              </button>
            )
          })}
        </div>
      </div>

      <div
        className={`flex flex-col gap-8 rounded-xl p-8 w-full
          xl:flex-row xl:h-94
          l:px-9 l:pb-10 l:pt-9 l:h-210
          m:px-7 m:pb-8 m:pt-7 m:h-173 m:gap-6
          s:px-5 s:pb-6 s:pt-5 s:h-165 s:gap-6
          xs:px-4 xs:pb-5 xs:pt-4 xs:h-134 xs:gap-5.5
          ${colors.background}`}
      >
        <div className="w-full xl:h-78 xl:w-95 l:h-110 m:h-86 s:h-83 xs:h-49.5 shrink-0 overflow-hidden rounded-lg">
          <img
            src={thumbnailUrl}
            alt={`${partName} 파트 대표 이미지`}
            className="size-full object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-7 m:gap-6 xl:py-2.5 l:px-2.5 m:px-2">
          <div className="flex flex-col gap-3">
            <Typography as="h3" variant="body1.2" className={`${colors.title} xs:text-[14px]!`}>
              파트 소개
            </Typography>

            <div className="flex flex-col gap-2">
              {part.introductions.map((text, index) => (
                <div key={`${index}-${text}`} className="flex items-start gap-2">
                  <Typography as="span" variant="caption1.2" className={`py-0.5 ${colors.number}`}>
                    {String(index + 1).padStart(2, '0')}
                  </Typography>
                  <Typography as="p" variant="body1.3" className="xs:text-[14px]!">
                    {text}
                  </Typography>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Typography as="h3" variant="body1.2" className={`${colors.title} xs:text-[14px]!`}>
              이런 사람에게 추천해요
            </Typography>

            {part.recommendations.map((text, index) => (
              <div key={`${index}-${text}`} className="flex items-start gap-2">
                <Typography as="span" variant="caption1.2" className={`py-0.5 ${colors.number}`}>
                  {String(index + 1).padStart(2, '0')}
                </Typography>
                <Typography as="p" variant="body1.3" className="xs:text-[14px]!">
                  {text}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SemesterActivityCard({ part }: { part: PartStudy }) {
  const semester =
    part.semester.semesterType === 'FIRST'
      ? `${part.semester.academicYear}-1`
      : `${part.semester.academicYear}-2`
  const sessions = [...part.partSessions].sort((a, b) => a.position - b.position)

  return (
    <section
      className="
        w-full rounded-xl border border-gray-100 bg-white
        xs:px-3 xs:py-5
        s:px-5 s:pt-8 s:pb-40
        m:px-5 m:pt-8 m:pb-10
        l:px-7 l:pt-10 l:pb-11
        xl:px-8 xl:pt-10 xl:pb-13
      "
    >
      <div
        className="
          flex flex-col rounded-xl
          xs:gap-5
          s:gap-7
          m:gap-7
          l:gap-7
          xl:gap-8
        "
      >
        <Typography
          as="div"
          variant="body1.3"
          className="
            flex items-center gap-1
            xs:pl-2
            s:pl-2.5
            m:px-2.5
            l:pl-3 l:pr-2
            xl:px-3
          "
        >
          <span className="text-sub">{semester} 파트장</span>
          <span className="text-grayscale-400">|</span>
          <span className="text-black xs:pl-0.5">{part.leadName}</span>
        </Typography>

        <div className="flex w-full flex-col">
          {sessions.length === 0 ? (
            <Typography as="p" variant="body2.3" className="px-3 text-sub">
              등록된 파트 활동이 없어요.
            </Typography>
          ) : (
            sessions.map((session, index) => (
              <div key={session.partSessionId}>
                <div
                  className="
                    flex flex-col gap-3.5
                    xs:px-2.5
                    s:px-3
                    m:px-3
                    l:px-3.5
                    xl:px-3.5
                  "
                >
                  <Typography as="h3" variant="body1.2" className={'text-blue-400 xs:text-[14px]!'}>
                    {session.position}주차
                  </Typography>

                  <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                      {session.isHighlighted && <StarIcon className="shrink-0 size-4 s:size-5" />}
                      <Typography as="h4" variant="body1.2" className="text-black xs:text-[14px]!">
                        {session.title}
                      </Typography>
                    </div>

                    <Typography as="p" variant="body2.3" className="text-sub">
                      {session.description}
                    </Typography>
                  </div>
                </div>

                {index !== sessions.length - 1 && (
                  <div
                    className="h-px w-full bg-gray-100
                  xs:my-5
                  s:my-8
                  m:my-8
                  l:my-8
                  xl:my-8
                  "
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}

export default function PartCardContent(props: PartCardContentProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-7">
      <PartIntroductionCard {...props} />
      <SemesterActivityCard part={props.part} />
    </div>
  )
}
