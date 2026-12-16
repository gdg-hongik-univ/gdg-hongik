import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronIcon, Tabs, Typography } from '@gdg/design-system'
import ActivityInfo from '../components/ActivityInfo'
import SemesterSelector from '../components/common/SemesterSelector'
import StudyList from '../components/study/StudyList'
import { CONTENT_LAYOUT_CLASS } from '../constants/layout'
import { useStudyDetail } from '../hooks/useStudyDetail'

const ACTIVITY_PAGES = [
  { value: 'study', label: '정규 스터디' },
  { value: 'project-track', label: '프로젝트 트랙' },
  { value: 'part', label: '파트' },
]

export default function StudyPage() {
  const navigate = useNavigate()
  const [selectedSemester, setSelectedSemester] = useState('')
  const { state, retry } = useStudyDetail()
  const semesters = state.status === 'success' ? state.items : []
  const semester = semesters.find((item) => item.semester === selectedSemester) ?? semesters[0]
  const isEmpty = state.status === 'success' && !semester

  return (
    <div
      className={`${CONTENT_LAYOUT_CLASS} flex flex-col gap-8 pt-22 pb-30 s:gap-12 s:pt-26 s:pb-80 min-[768px]:gap-13 min-[768px]:pt-38 min-[768px]:pb-80 min-[1024px]:pt-20`}
    >
      <Link
        to="/"
        className="flex w-fit items-center py-1 text-gray-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
      >
        <ChevronIcon direction="left" size="lg" aria-hidden="true" />
        <Typography variant="body1.2" className="xs:text-body2!">
          뒤로 가기
        </Typography>
      </Link>

      <Tabs value="study" onValueChange={(value) => navigate(`/${value}`)}>
        <Typography
          as="h1"
          variant="display3.1"
          isEn
          className="mb-3 xs:text-subtitle1! min-[600px]:mb-4"
        >
          Learn &amp; Build
        </Typography>
        <div className="flex items-center border-b-2 border-gray-100">
          <Tabs.List aria-label="학습 활동 종류" className="min-w-0 flex-1 border-b-0">
            {ACTIVITY_PAGES.map((page) => (
              <Tabs.Trigger
                key={page.value}
                value={page.value}
                className="border-b-0 px-3 py-2 font-primary text-body2 whitespace-nowrap aria-selected:shadow-[inset_0_-2px_var(--color-black)] min-[600px]:px-4 min-[600px]:py-3.5 min-[600px]:text-subtitle4 min-[600px]:aria-selected:font-bold"
              >
                {page.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>

        <Tabs.Content
          value="study"
          className="flex flex-col gap-7 pt-7 min-[600px]:gap-8 s:pt-8 min-[768px]:gap-13 min-[768px]:pt-9"
        >
          <ActivityInfo activityType="regularStudy" titleAs="p" />
          <Typography
            as="p"
            variant="body2.3"
            role="status"
            className={isEmpty ? undefined : 'sr-only'}
          >
            {isEmpty ? '등록된 스터디가 없어요.' : null}
          </Typography>
          {state.status === 'loading' ? (
            <Typography as="p" variant="body2.3" role="status" aria-busy="true">
              스터디 정보를 불러오는 중이에요.
            </Typography>
          ) : state.status === 'error' ? (
            <div className="flex flex-col items-start gap-3">
              <Typography as="p" variant="body2.3" role="alert">
                스터디 정보를 불러오지 못했어요.
              </Typography>
              <button
                type="button"
                onClick={retry}
                className="rounded-lg border border-outline px-4 py-2 text-body2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                다시 시도
              </button>
            </div>
          ) : semester ? (
            <div className="flex flex-col gap-4 s:gap-6 min-[768px]:flex-row min-[768px]:gap-10 min-[1024px]:gap-18">
              <SemesterSelector
                semesters={semesters.map((item) => item.semester)}
                value={semester.semester}
                onChange={setSelectedSemester}
              />
              <div className="min-w-0 flex-1" role="region" aria-labelledby="study-list-title">
                <h2 id="study-list-title" className="sr-only">
                  {semester.semester}학기 정규 스터디 목록
                </h2>
                <p className="sr-only" role="status">
                  {semester.semester}학기 스터디 {semester.studies.length}개
                </p>
                <div className="rounded-xl bg-background px-4 py-6 ring-1 ring-gray-100 ring-inset m:px-6 m:py-7 min-[1024px]:border min-[1024px]:border-gray-100 min-[1024px]:ring-0 l:px-8 l:py-9 xl:px-9 xl:py-10">
                  {semester.studies.length === 0 ? (
                    <Typography as="p" variant="body2.3" className="py-6 text-center text-gray-500">
                      등록된 스터디가 없어요.
                    </Typography>
                  ) : (
                    <ul className="flex flex-col gap-4.5 min-[600px]:gap-5">
                      {semester.studies.map((study) => (
                        <StudyList key={study.id} study={study} />
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ) : null}
        </Tabs.Content>
      </Tabs>
    </div>
  )
}
