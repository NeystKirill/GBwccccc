import { useState } from 'react'
import LangTabs from '../../components/LangTabs'

export default function ContactsPageEditor({ content, onSave }) {
  const [form, setForm] = useState(content || {
    ru: { eyebrow: '', titlePlain: '', titleItalic: '', subtitle: '', infoTitle: '', infoDesc: '', addressLabel: '', addressVal: '', phoneLabel: '', phoneVal: '', emailLabel: '', emailVal: '', socialLabel: '', formTitle: '', fieldName: '', fieldNamePh: '', fieldCompany: '', fieldCompanyPh: '', fieldEmail: '', fieldEmailPh: '', fieldSubject: '', fieldSubjectPh: '', fieldMessage: '', fieldMessagePh: '', send: '', sending: '', success: '', error: '' },
    en: { eyebrow: '', titlePlain: '', titleItalic: '', subtitle: '', infoTitle: '', infoDesc: '', addressLabel: '', addressVal: '', phoneLabel: '', phoneVal: '', emailLabel: '', emailVal: '', socialLabel: '', formTitle: '', fieldName: '', fieldNamePh: '', fieldCompany: '', fieldCompanyPh: '', fieldEmail: '', fieldEmailPh: '', fieldSubject: '', fieldSubjectPh: '', fieldMessage: '', fieldMessagePh: '', send: '', sending: '', success: '', error: '' },
    kk: { eyebrow: '', titlePlain: '', titleItalic: '', subtitle: '', infoTitle: '', infoDesc: '', addressLabel: '', addressVal: '', phoneLabel: '', phoneVal: '', emailLabel: '', emailVal: '', socialLabel: '', formTitle: '', fieldName: '', fieldNamePh: '', fieldCompany: '', fieldCompanyPh: '', fieldEmail: '', fieldEmailPh: '', fieldSubject: '', fieldSubjectPh: '', fieldMessage: '', fieldMessagePh: '', send: '', sending: '', success: '', error: '' },
    image: '',
    stats: []
  })
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  const getField = (f) => ({
    ru: form.ru?.[f] || '',
    en: form.en?.[f] || '',
    kk: form.kk?.[f] || ''
  })
  const setField = (f, v) => setForm(old => ({
    ...old,
    ru: { ...old.ru, [f]: v.ru },
    en: { ...old.en, [f]: v.en },
    kk: { ...old.kk, [f]: v.kk },
  }))

  const save = async () => {
    setSaving(true); setMsg('')
    try { await onSave(form); setMsg('✅ Сохранено') }
    catch { setMsg('❌ Ошибка') }
    finally { setSaving(false) }
  }

  return (
    <div className="adm-form">
      <div className="adm-form-body">
        <div className="adm-section-info" style={{ marginBottom: 20 }}>
          Полное редактирование страницы «Контакты и сотрудники».
        </div>

        <h3 style={{ margin: '0 0 16px', fontSize: 15, color: 'var(--adm-navy)', borderBottom: '2px solid var(--adm-border)', paddingBottom: 8 }}>🏠 Hero секция</h3>
        <div style={{ marginBottom: 20 }}>
          <ImageUpload label="Фоновое изображение (Hero)" value={form.image} onChange={v => setForm({ ...form, image: v })} />
        </div>
        <LangTabs label="Eyebrow" value={getField('eyebrow')} onChange={v => setField('eyebrow', v)} />
        <LangTabs label="Заголовок (основной)" value={getField('titlePlain')} onChange={v => setField('titlePlain', v)} />
        <LangTabs label="Заголовок (курсив)" value={getField('titleItalic')} onChange={v => setField('titleItalic', v)} />
        <LangTabs label="Подзаголовок" value={getField('subtitle')} onChange={v => setField('subtitle', v)} multiline rows={2} />

        <h3 style={{ margin: '24px 0 16px', fontSize: 15, color: 'var(--adm-navy)', borderBottom: '2px solid var(--adm-border)', paddingBottom: 8 }}>📊 Статистика (Hero)</h3>
        <DynamicList
          items={form.stats || []}
          onChange={v => setForm({ ...form, stats: v })}
          defaultItem={() => ({ value: '', label: {} })}
          renderItem={(item, onChange) => (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <input className="adm-input" placeholder="Значение (3, 13+, Астана)" value={item.value || ''} onChange={e => onChange({ ...item, value: e.target.value })} />
              <LangTabs label="Подпись" value={item.label || {}} onChange={v => onChange({ ...item, label: v })} />
            </div>
          )}
        />

        <h3 style={{ margin: '24px 0 16px', fontSize: 15, color: 'var(--adm-navy)', borderBottom: '2px solid var(--adm-border)', paddingBottom: 8 }}>📋 Контактная информация</h3>
        <LangTabs label="Заголовок блока" value={getField('infoTitle')} onChange={v => setField('infoTitle', v)} />
        <LangTabs label="Описание блока" value={getField('infoDesc')} onChange={v => setField('infoDesc', v)} multiline rows={2} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <LangTabs label="Лейбл: Адрес" value={getField('addressLabel')} onChange={v => setField('addressLabel', v)} />
          <LangTabs label="Адрес" value={getField('addressVal')} onChange={v => setField('addressVal', v)} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
          <LangTabs label="Лейбл: Телефон" value={getField('phoneLabel')} onChange={v => setField('phoneLabel', v)} />
          <LangTabs label="Телефон" value={getField('phoneVal')} onChange={v => setField('phoneVal', v)} />
          <LangTabs label="Лейбл: Email" value={getField('emailLabel')} onChange={v => setField('emailLabel', v)} />
          <LangTabs label="Email" value={getField('emailVal')} onChange={v => setField('emailVal', v)} />
        </div>

        <LangTabs label="Лейбл: Соцсети" value={getField('socialLabel')} onChange={v => setField('socialLabel', v)} style={{ marginTop: 16 }} />

        <h3 style={{ margin: '24px 0 16px', fontSize: 15, color: 'var(--adm-navy)', borderBottom: '2px solid var(--adm-border)', paddingBottom: 8 }}>📝 Форма обратной связи</h3>
        <LangTabs label="Заголовок формы" value={getField('formTitle')} onChange={v => setField('formTitle', v)} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <LangTabs label="Поле: Имя (лейбл)" value={getField('fieldName')} onChange={v => setField('fieldName', v)} />
          <LangTabs label="Поле: Имя (placeholder)" value={getField('fieldNamePh')} onChange={v => setField('fieldNamePh', v)} />
          <LangTabs label="Поле: Организация (лейбл)" value={getField('fieldCompany')} onChange={v => setField('fieldCompany', v)} />
          <LangTabs label="Поле: Организация (placeholder)" value={getField('fieldCompanyPh')} onChange={v => setField('fieldCompanyPh', v)} />
          <LangTabs label="Поле: Email (лейбл)" value={getField('fieldEmail')} onChange={v => setField('fieldEmail', v)} />
          <LangTabs label="Поле: Email (placeholder)" value={getField('fieldEmailPh')} onChange={v => setField('fieldEmailPh', v)} />
          <LangTabs label="Поле: Тема (лейбл)" value={getField('fieldSubject')} onChange={v => setField('fieldSubject', v)} />
          <LangTabs label="Поле: Тема (placeholder)" value={getField('fieldSubjectPh')} onChange={v => setField('fieldSubjectPh', v)} />
          <LangTabs label="Поле: Сообщение (лейбл)" value={getField('fieldMessage')} onChange={v => setField('fieldMessage', v)} />
          <LangTabs label="Поле: Сообщение (placeholder)" value={getField('fieldMessagePh')} onChange={v => setField('fieldMessagePh', v)} />
        </div>

        <LangTabs label="Кнопка 'Отправить'" value={getField('send')} onChange={v => setField('send', v)} style={{ marginTop: 16 }} />
        <LangTabs label="Текст 'Отправка…'" value={getField('sending')} onChange={v => setField('sending', v)} />
        <LangTabs label="Сообщение об успехе" value={getField('success')} onChange={v => setField('success', v)} />
        <LangTabs label="Сообщение об ошибке" value={getField('error')} onChange={v => setField('error', v)} />
      </div>
      <div className="adm-form-footer">
        {msg && <span style={{ fontSize: 13 }}>{msg}</span>}
        <button className="adm-btn adm-btn--primary" onClick={save} disabled={saving}>
          {saving ? 'Сохранение…' : 'Сохранить'}
        </button>
      </div>
    </div>
  )
}
