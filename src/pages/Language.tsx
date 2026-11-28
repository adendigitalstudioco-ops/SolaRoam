import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import LanguageHub from '../components/language/LanguageHub'
import LanguagePicker from '../components/language/LanguagePicker'
import LevelPicker from '../components/language/LevelPicker'
import {
  resolveLanguage,
  type LanguageOption,
  type LanguageStage,
} from '../config/languages'
import { useAppStore } from '../store/useAppStore'

type Step = 'language' | 'level' | 'hub'

export default function Language() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const selectedLanguage = useAppStore((s) => s.selectedLanguage)
  const languageStage = useAppStore((s) => s.languageStage)
  const languageSetupComplete = useAppStore((s) => s.languageSetupComplete)
  const completeLanguageSetup = useAppStore((s) => s.completeLanguageSetup)
  const resetLanguageSetup = useAppStore((s) => s.resetLanguageSetup)

  const [step, setStep] = useState<Step>(() =>
    languageSetupComplete ? 'hub' : 'language',
  )
  const [draftLanguage, setDraftLanguage] = useState<LanguageOption | null>(null)

  useEffect(() => {
    if (!languageSetupComplete && step === 'hub') {
      setStep('language')
    }
  }, [languageSetupComplete, step])

  const setupActive = pathname === '/dil' && step !== 'hub'

  useEffect(() => {
    document.body.classList.toggle('language-setup', setupActive)
    return () => document.body.classList.remove('language-setup')
  }, [setupActive])

  const closeSetup = () => {
    resetLanguageSetup()
    setDraftLanguage(null)
    setStep('language')
    navigate('/')
  }

  if (step === 'language') {
    return (
      <LanguagePicker
        initialId={draftLanguage?.id}
        onBack={closeSetup}
        onContinue={(language) => {
          setDraftLanguage(language)
          setStep('level')
        }}
      />
    )
  }

  if (step === 'level') {
    return (
      <LevelPicker
        language={draftLanguage ?? resolveLanguage(selectedLanguage)}
        onBack={() => setStep('language')}
        onContinue={(stage: LanguageStage) => {
          if (!draftLanguage) return
          completeLanguageSetup(draftLanguage.id, stage)
          setStep('hub')
        }}
      />
    )
  }

  return (
    <LanguageHub
      language={resolveLanguage(selectedLanguage)}
      stage={languageStage ?? 1}
      onChangeLanguage={() => {
        resetLanguageSetup()
        setDraftLanguage(null)
        setStep('language')
      }}
    />
  )
}
