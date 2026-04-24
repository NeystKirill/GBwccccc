import { useState, useEffect } from 'react'
import api from '../../../services/api'
import LangTabs from '../components/LangTabs'

export default function SettingsSection() {
  const [settings, setSettings] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)

  const fetchSettings = async () => {
    setLoading(true)
    try {
      const data = await api.settings.listRaw()
      setSettings(data)
    } catch (err) {
      setError('Ошибка загрузки настроек')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSettings()
  }, [])

  const handleChange = (key, value) => {
    setSettings(prev => prev.map(s => s.key === key ? { ...s, value } : s))
    setSuccess(false)
  }

  const handleSave = async () => {
    setSaving(true)
    setError(null)
    setSuccess(false)
    try {
      // Convert list back to object for PATCH
      const payload = settings.reduce((acc, s) => {
        acc[s.key] = s.value
        return acc
      }, {})
      await api.settings.update(payload)
      setSuccess(true)
      
      // Notify other components (if they use window events or similar)
      window.dispatchEvent(new Event('settingsUpdated'))
      
    } catch (err) {
      setError('Ошибка при сохранении')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="adm-loading">Загрузка…</div>

  const groups = settings.reduce((acc, s) => {
    const g = s.group || 'general'
    if (!acc[g]) acc[g] = []
    acc[g].push(s)
    return acc
  }, {})

  const isI18n = (val) => val && typeof val === 'object' && val.ru !== undefined

  return (
    <div className="adm-settings">
      <div className="adm-section-info">
        Глобальные настройки сайта: контактные данные, социальные сети и системные параметры.
      </div>

      {Object.entries(groups).map(([group, groupSettings]) => (
        <div key={group} className="adm-settings-group">
          <h3 className="adm-settings-group-title" style={{textTransform:'uppercase', fontSize:14, letterSpacing:'1px'}}>
            {group === 'footer' ? '📁 Подвал (Footer)' : group === 'social' ? '🌐 Соцсети' : group === 'general' ? '⚙️ Основные' : group}
          </h3>
          <div className="adm-form-body">
            {groupSettings.map(s => (
              <div key={s.key} className="adm-field">
                <label className="adm-field-label">{s.label || s.key}</label>
                {isI18n(s.value) ? (
                  <LangTabs value={s.value} onChange={v => handleChange(s.key, v)} multiline={s.key.includes('address') || s.key.includes('copyright')} rows={2} />
                ) : s.type === 'boolean' ? (
                  <label className="adm-toggle">
                    <input type="checkbox" checked={s.value} onChange={e => handleChange(s.key, e.target.checked)} />
                    <span>Включено</span>
                  </label>
                ) : (
                  <input 
                    className="adm-input" 
                    value={s.value || ''} 
                    onChange={e => handleChange(s.key, e.target.value)} 
                    placeholder={s.key.startsWith('social_') ? 'https://...' : ''}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="adm-form-footer" style={{marginTop:'30px', borderTop:'1px solid #eee', paddingTop:'20px'}}>
        {error && <div className="adm-error" style={{marginBottom:'10px'}}>{error}</div>}
        {success && <div className="adm-success" style={{marginBottom:'10px', color:'#4bbc7a'}}>✅ Настройки сохранены и применены!</div>}
        <button 
          className="adm-btn adm-btn--primary" 
          onClick={handleSave} 
          disabled={saving}
        >
          {saving ? 'Сохранение…' : 'Сохранить все изменения'}
        </button>
      </div>

      <style>{`
        .adm-settings-group { margin-bottom: 40px; background: #fff; padding: 20px; border-radius: 8px; border: 1px solid #eee; }
        .adm-settings-group-title { margin-bottom: 20px; font-size: 18px; color: var(--navy); border-bottom: 2px solid #f0f0f0; padding-bottom: 10px; }
      `}</style>
    </div>
  )
}
