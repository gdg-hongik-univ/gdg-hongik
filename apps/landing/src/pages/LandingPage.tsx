import Hero, { HeroIntroduction } from '../components/Hero'
import { ChevronIcon, Tabs, Typography } from '@gdg/design-system'
import { type MouseEventHandler, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ActivityInfo from '../components/ActivityInfo'
import UpcomingEvents from '../components/upcomingEvents/UpcomingEvents'
import LandingOrbits from '../components/LandingOrbits'
import { Faq } from '../components/Faq'
import PartCardList from '../components/partcardList/PartCardList'
import TopBanner from '../components/banner/TopBanner'
import ProjectTrack from '../components/ProjectTrack'
import CarouselCardList from '../components/CarouselCardList'
import { getStudies } from '../api/study'
import type { regularStudyType } from '../types/study'
import { getEvents } from '../api/event'
import type { eventItems } from '../types/event'
import BottomBanner from '../components/banner/BottomBanner'
import { api } from '../api/client'
import { RecruitmentNoticeModal } from '../components/modal/RecruitmentNoticeModal'
import { CONTENT_LAYOUT_CLASS } from '../constants/layout'

const ACTIVITY_TABS = [
  { value: 'regularStudy', label: '정규 스터디', detailPath: '/study' },
  { value: 'projectTrack', label: '프로젝트 트랙', detailPath: '/project-track' },
  { value: 'partStudy', label: '파트', detailPath: '/part' },
] as const

const DETAIL_LINK_CLASS =
  'items-center justify-center gap-1 whitespace-nowrap text-body2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'

export default function LandingPage() {
  const introductionRef = useRef<HTMLElement>(null)
  const recruitmentNoticeRef = useRef<HTMLDialogElement>(null)
  const [activeActivity, setActiveActivity] = useState<string>(ACTIVITY_TABS[0].value)
  const activeTab = ACTIVITY_TABS.find((tab) => tab.value === activeActivity) ?? ACTIVITY_TABS[0]

  const [studies, setStudies] = useState<regularStudyType | null>(null)
  const [studiesError, setStudiesError] = useState(false)

  const [events, setEvents] = useState<eventItems | null>(null)
  const [eventsError, setEventsError] = useState(false)
  const [isRecruiting, setIsRecruiting] = useState<boolean | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    getEvents(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setEvents(data)
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error('이벤트 정보를 불러오지 못했습니다.', error)
        setEventsError(true)
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    getStudies(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setStudies(data)
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error('스터디 정보를 불러오지 못했습니다.', error)
        setStudiesError(true)
      })

    return () => controller.abort()
  }, [])

  const studyCards = studiesError ? (
    <p role="alert" className={CONTENT_LAYOUT_CLASS}>
      스터디 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
    </p>
  ) : studies === null ? (
    <p role="status" className={CONTENT_LAYOUT_CLASS}>
      스터디 정보를 불러오는 중이에요.
    </p>
  ) : studies.items.length === 0 ? (
    <p className={CONTENT_LAYOUT_CLASS}>등록된 스터디가 없어요.</p>
  ) : (
    <CarouselCardList type="study" studies={studies} />
  )

  const eventCards = eventsError ? (
    <p role="alert" className={CONTENT_LAYOUT_CLASS}>
      이벤트 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.
    </p>
  ) : events === null ? (
    <p role="status" className={CONTENT_LAYOUT_CLASS}>
      이벤트 정보를 불러오는 중이에요.
    </p>
  ) : events.items.length === 0 ? (
    <p className={CONTENT_LAYOUT_CLASS}>등록된 이벤트가 없어요.</p>
  ) : (
    <CarouselCardList type="event" events={events} />
  )

  useEffect(() => {
    const controller = new AbortController()

    api
      .get<{ is_recruitment?: boolean }>('config.json', { signal: controller.signal })
      .then((config) => {
        if (!controller.signal.aborted) setIsRecruiting(config?.is_recruitment === true)
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error('모집 설정을 불러오지 못했습니다.', error)
        setIsRecruiting(false)
      })

    return () => controller.abort()
  }, [])

  const handleRecruitmentClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (isRecruiting === null) return

    if (isRecruiting) {
      window.location.assign('https://onboarding.wawoo.dev/')
      return
    }

    event.currentTarget.focus({ preventScroll: true })
    recruitmentNoticeRef.current?.showModal()
  }

  return (
    <div className="w-full flex flex-col items-center">
      <Hero
        isRecruiting={isRecruiting}
        onRecruitmentClick={handleRecruitmentClick}
        introductionRef={introductionRef}
      />
      <section
        ref={introductionRef}
        className="flex w-full flex-col min-[1024px]:min-h-svh min-[1024px]:pt-18"
      >
        <HeroIntroduction />
        <TopBanner />
      </section>
      <section
        className="flex w-full flex-col gap-3 pt-18 pb-8 s:pt-30 s:pb-15 m:pt-30 m:pb-15 l:pt-35 l:pb-20 xl:pt-35 xl:pb-20 min-[600px]:gap-4"
        aria-label="스터디 소개"
      >
        <div className={CONTENT_LAYOUT_CLASS}>
          <Typography as="h2" variant="display3.1" isEn={true} className="xs:text-subtitle1!">
            Learn & Build
          </Typography>
        </div>
        <Tabs value={activeActivity} onValueChange={setActiveActivity}>
          <div className={`${CONTENT_LAYOUT_CLASS} flex`}>
            <Tabs.List aria-label="스터디 종류" className="min-w-0 flex-1">
              {ACTIVITY_TABS.map((tab) => (
                <Tabs.Trigger
                  key={tab.value}
                  value={tab.value}
                  className="px-3 py-2 font-primary text-body2 min-[600px]:px-4 min-[600px]:py-3.5 min-[600px]:text-subtitle4 aria-selected:font-bold"
                >
                  {tab.label}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            <Link
              to={activeTab.detailPath}
              aria-label={`${activeTab.label} 자세히 보기`}
              className={`${DETAIL_LINK_CLASS} hidden shrink-0 border-b-2 border-gray-100 px-4 text-gray-500 hover:text-text-black min-[600px]:flex`}
            >
              자세히 보기
              <ChevronIcon size="sm" aria-hidden="true" />
            </Link>
          </div>

          {ACTIVITY_TABS.map((tab) => (
            <Tabs.Content
              key={tab.value}
              value={tab.value}
              className="flex flex-col gap-7 pt-7 min-[600px]:gap-9 min-[600px]:pt-9"
            >
              <div className={`${CONTENT_LAYOUT_CLASS} flex flex-col gap-7 min-[600px]:gap-9`}>
                <ActivityInfo activityType={tab.value} />
                {tab.value === 'partStudy' && <PartCardList />}
                {tab.value === 'projectTrack' && <ProjectTrack />}
              </div>
              {tab.value === 'regularStudy' && studyCards}
            </Tabs.Content>
          ))}
          <div className={`${CONTENT_LAYOUT_CLASS} mt-6 min-[600px]:hidden`}>
            <Link
              to={activeTab.detailPath}
              className={`${DETAIL_LINK_CLASS} flex min-h-11 w-full rounded-sm border border-gray-200 px-3 text-text-black`}
            >
              {activeTab.label} 더보기
              <ChevronIcon size="sm" aria-hidden="true" />
            </Link>
          </div>
        </Tabs>
      </section>
      <section
        className="flex w-full flex-col gap-9 xs:gap-7 s:gap-7 pt-10 pb-18 s:pt-20 s:pb-45 m:pt-20 m:pb-45 l:pt-25 l:pb-50 xl:pt-25 xl:pb-50"
        aria-label="지난 학기 활동 소개"
      >
        <div className={`${CONTENT_LAYOUT_CLASS} flex flex-col gap-7`}>
          <Typography as="h2" variant="display3.1" isEn={true} className="xs:text-subtitle1!">
            Meet & Connect
          </Typography>
          <ActivityInfo activityType="meetNConnect" />
        </div>
        {eventCards}
      </section>
      <UpcomingEvents />
      <LandingOrbits />
      <BottomBanner isRecruiting={isRecruiting} onRecruitmentClick={handleRecruitmentClick} />
      <Faq />
      <RecruitmentNoticeModal dialogRef={recruitmentNoticeRef} />
    </div>
  )
}
