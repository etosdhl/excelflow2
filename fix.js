import fs from 'fs';
const content = fs.readFileSync('src/App.tsx', 'utf-8');
const returnIndex = content.indexOf('  return (');
if (returnIndex !== -1) {
  const newReturn = `  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-4 flex items-center gap-3 border-b border-slate-800">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <FileSpreadsheet className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-semibold">ExcelFlow</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <button 
            onClick={() => setActiveMenu('data')}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium \${activeMenu === 'data' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}\`}
          >
            <Upload className="w-4 h-4" /> Data Sources
          </button>
          <button 
            onClick={() => setActiveMenu('manual')}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium \${activeMenu === 'manual' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}\`}
          >
            <Settings className="w-4 h-4" /> Manual Workflow
          </button>
          <button 
            onClick={() => setActiveMenu('ai')}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium \${activeMenu === 'ai' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}\`}
          >
            <Wand2 className="w-4 h-4" /> AI Auto-Gen
          </button>
          <button 
            onClick={() => setActiveMenu('io')}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium \${activeMenu === 'io' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}\`}
          >
            <FileJson className="w-4 h-4" /> Import / Export
          </button>
          <button 
            onClick={() => setActiveMenu('templates')}
            className={\`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium \${activeMenu === 'templates' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}\`}
          >
            <Save className="w-4 h-4" /> Templates
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shrink-0">
          <h2 className="text-xl font-semibold text-slate-800">
            {activeMenu === 'data' && 'Data Sources'}
            {activeMenu === 'manual' && 'Manual Workflow'}
            {activeMenu === 'ai' && 'AI Auto-Gen'}
            {activeMenu === 'io' && 'Import / Export'}
            {activeMenu === 'templates' && 'Templates'}
          </h2>
          <button 
            onClick={handleDownload}
            disabled={steps.length === 0 || processedData.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Download Result
          </button>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6 flex flex-col lg:flex-row gap-6 relative">
          {aiLoading && (
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
              <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center max-w-sm w-full mx-4 border border-emerald-100">
                <div className="relative w-20 h-20 mb-6">
                  <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                  <Wand2 className="absolute inset-0 m-auto w-8 h-8 text-emerald-600 animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 text-center">AI Sedang Menganalisis</h3>
                <p className="text-sm text-slate-500 text-center leading-relaxed">
                  Mempelajari pola perubahan dari data sebelum ke sesudah untuk membuat workflow otomatis...
                </p>
              </div>
            </div>
          )}

          {/* Left Pane: Controls */}
          <div className="w-full lg:w-1/3 flex flex-col gap-6 shrink-0">
            {activeMenu === 'data' && (
              <>
                {/* Upload Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Upload className="w-5 h-5 text-slate-500" />
                    Upload Data
                  </h2>
                  <label className={\`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors \${files.length > 0 ? 'border-emerald-400 bg-emerald-50 hover:bg-emerald-100' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}\`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className={\`w-8 h-8 mb-3 \${files.length > 0 ? 'text-emerald-500' : 'text-slate-400'}\`} />
                      <p className="mb-2 text-sm text-slate-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                      <p className="text-xs text-slate-500">.xlsx, .xls, .csv</p>
                    </div>
                    <input type="file" multiple className="hidden" accept=".xlsx, .xls, .csv" onChange={handleFileUpload} />
                  </label>
                  {files.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Uploaded Files</div>
                      <div className="max-h-32 overflow-y-auto space-y-1 pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {files.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-100">
                            <FileSpreadsheet className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-xs text-slate-700 truncate" title={file.name}>{file.name}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 mt-2 border-t border-slate-100 text-sm text-emerald-600 flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        Total {data.length} rows loaded
                      </div>
                    </div>
                  )}
                </div>

                {/* Database Upload Section */}
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Database className="w-5 h-5 text-slate-500" />
                    Upload Database (Optional)
                  </h2>
                  <p className="text-xs text-slate-500 mb-4">Upload a database file to use with VLOOKUP steps.</p>
                  <label className={\`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer transition-colors \${databaseFiles.length > 0 ? 'border-emerald-400 bg-emerald-50 hover:bg-emerald-100' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}\`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Database className={\`w-6 h-6 mb-2 \${databaseFiles.length > 0 ? 'text-emerald-500' : 'text-slate-400'}\`} />
                      <p className="mb-1 text-xs text-slate-500"><span className="font-semibold">Click to upload</span> database</p>
                    </div>
                    <input type="file" multiple className="hidden" accept=".xlsx, .xls, .csv" onChange={handleDatabaseUpload} />
                  </label>
                  {databaseFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Database Files</div>
                      <div className="max-h-32 overflow-y-auto space-y-1 pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {databaseFiles.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-100">
                            <Database className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-xs text-slate-700 truncate" title={file.name}>{file.name}</span>
                          </div>
                        ))}
                      </div>
                      <div className="pt-2 mt-2 border-t border-slate-100 text-sm text-emerald-600 flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                        Total {databaseData.length} rows loaded
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeMenu === 'manual' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-medium flex items-center gap-2">
                    <Settings className="w-5 h-5 text-slate-500" />
                    Configure Workflow
                  </h2>
                  {steps.length > 0 && (
                    <button 
                      onClick={() => { setSteps([]); setAiAnalysis(''); }}
                      className="text-xs text-red-500 hover:text-red-700 font-medium flex items-center gap-1 transition-colors"
                    >
                      <Trash2 className="w-3 h-3" />
                      Clear All
                    </button>
                  )}
                </div>
                
                <div className="flex-1 overflow-y-auto pr-2 mb-4 space-y-3 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                  {steps.map((step, index) => (
                    <div key={step.id} className="border border-slate-200 rounded-lg bg-white overflow-hidden shadow-sm">
                      <div className="flex items-center justify-between p-3 bg-slate-50 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                            {index + 1}
                          </span>
                          <span className="font-semibold text-sm text-slate-700">{step.type.replace('_', ' ')}</span>
                        </div>
                        <button onClick={() => removeStep(step.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="p-3">
                        {step.type === 'RENAME_COLUMN' && (
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="text" 
                              placeholder="Old Name" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).oldName || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), oldName: e.target.value })}
                            />
                            <input 
                              type="text" 
                              placeholder="New Name" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).newName || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), newName: e.target.value })}
                            />
                          </div>
                        )}
                        {step.type === 'REMOVE_COLUMN' && (
                          <input 
                            type="text" 
                            placeholder="Column Name to Remove" 
                            className="text-sm p-2 border rounded w-full"
                            value={(step.params || {}).columnName || ''}
                            onChange={e => updateStep(step.id, { ...(step.params || {}), columnName: e.target.value })}
                          />
                        )}
                        {step.type === 'FILTER_ROW' && (
                          <div className="grid grid-cols-3 gap-2">
                            <input 
                              type="text" 
                              placeholder="Column" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).columnName || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), columnName: e.target.value })}
                            />
                            <select 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).operator || 'equals'}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), operator: e.target.value })}
                            >
                              <option value="equals">Equals</option>
                              <option value="contains">Contains</option>
                              <option value="greater_than">&gt;</option>
                              <option value="less_than">&lt;</option>
                            </select>
                            <input 
                              type="text" 
                              placeholder="Value" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).value || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), value: e.target.value })}
                            />
                          </div>
                        )}
                        {step.type === 'SORT' && (
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="text" 
                              placeholder="Column Name" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).columnName || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), columnName: e.target.value })}
                            />
                            <select 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).direction || 'asc'}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), direction: e.target.value })}
                            >
                              <option value="asc">Ascending</option>
                              <option value="desc">Descending</option>
                            </select>
                          </div>
                        )}
                        {step.type === 'ADD_COLUMN' && (
                          <div className="grid grid-cols-2 gap-2">
                            <input 
                              type="text" 
                              placeholder="New Column Name" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).newColumnName || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), newColumnName: e.target.value })}
                            />
                            <input 
                              type="text" 
                              placeholder="Static Value" 
                              className="text-sm p-2 border rounded"
                              value={(step.params || {}).value || ''}
                              onChange={e => updateStep(step.id, { ...(step.params || {}), value: e.target.value })}
                            />
                          </div>
                        )}
                        {step.type === 'CALCULATE' && (
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <input 
                                type="text" 
                                placeholder="Target Column Name" 
                                className="text-sm p-2 border rounded"
                                value={(step.params || {}).targetColumn || ''}
                                onChange={e => updateStep(step.id, { ...(step.params || {}), targetColumn: e.target.value })}
                              />
                              <input 
                                type="text" 
                                placeholder="Expression (e.g. [A] * [B])" 
                                className="text-sm p-2 border rounded"
                                value={(step.params || {}).expression || ''}
                                onChange={e => updateStep(step.id, { ...(step.params || {}), expression: e.target.value })}
                              />
                            </div>
                            <p className="text-[10px] text-slate-400">Gunakan [NamaKolom] untuk referensi. Contoh: [Harga] * [Jumlah] atau [Nama] + " " + [Gelar]</p>
                          </div>
                        )}
                        {step.type === 'GROUP_BY' && (
                          <div className="space-y-2">
                            <div>
                              <label className="text-xs text-slate-500 block mb-1">Group By Columns (comma separated, leave empty for Grand Total)</label>
                              <input 
                                type="text" 
                                placeholder="e.g. Category, Region" 
                                className="text-sm p-2 border rounded w-full"
                                value={((step.params || {}).groupByColumns || []).join(', ')}
                                onChange={e => {
                                  const cols = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                                  updateStep(step.id, { ...(step.params || {}), groupByColumns: cols });
                                }}
                              />
                            </div>
                            <div>
                              <label className="text-xs text-slate-500 block mb-1">Aggregations</label>
                              {((step.params || {}).aggregations || []).map((agg, idx) => (
                                <div key={idx} className="grid grid-cols-3 gap-2 mb-2">
                                  <input 
                                    type="text" 
                                    placeholder="Target Col" 
                                    className="text-sm p-2 border rounded"
                                    value={agg.targetColumn || ''}
                                    onChange={e => {
                                      const newAggs = [...((step.params || {}).aggregations || [])];
                                      newAggs[idx] = { ...newAggs[idx], targetColumn: e.target.value };
                                      updateStep(step.id, { ...(step.params || {}), aggregations: newAggs });
                                    }}
                                  />
                                  <select 
                                    className="text-sm p-2 border rounded"
                                    value={agg.type || 'sum'}
                                    onChange={e => {
                                      const newAggs = [...((step.params || {}).aggregations || [])];
                                      newAggs[idx] = { ...newAggs[idx], type: e.target.value };
                                      updateStep(step.id, { ...(step.params || {}), aggregations: newAggs });
                                    }}
                                  >
                                    <option value="sum">Sum</option>
                                    <option value="count">Count</option>
                                    <option value="avg">Average</option>
                                    <option value="min">Min</option>
                                    <option value="max">Max</option>
                                  </select>
                                  <div className="flex gap-1">
                                    <input 
                                      type="text" 
                                      placeholder="Result Col" 
                                      className="text-sm p-2 border rounded flex-1"
                                      value={agg.resultColumn || ''}
                                      onChange={e => {
                                        const newAggs = [...((step.params || {}).aggregations || [])];
                                        newAggs[idx] = { ...newAggs[idx], resultColumn: e.target.value };
                                        updateStep(step.id, { ...(step.params || {}), aggregations: newAggs });
                                      }}
                                    />
                                    <button 
                                      onClick={() => {
                                        const newAggs = [...((step.params || {}).aggregations || [])];
                                        newAggs.splice(idx, 1);
                                        updateStep(step.id, { ...(step.params || {}), aggregations: newAggs });
                                      }}
                                      className="px-2 text-red-500 hover:bg-red-50 rounded"
                                    >×</button>
                                  </div>
                                </div>
                              ))}
                              <button 
                                onClick={() => {
                                  const newAggs = [...((step.params || {}).aggregations || []), { targetColumn: '', type: 'sum', resultColumn: '' }];
                                  updateStep(step.id, { ...(step.params || {}), aggregations: newAggs });
                                }}
                                className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                              >+ Add Aggregation</button>
                            </div>
                          </div>
                        )}
                        {step.type === 'VLOOKUP' && (
                          <div className="space-y-2">
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Lookup Column (Main Data)</label>
                                <input 
                                  type="text" 
                                  placeholder="e.g. Product ID" 
                                  className="text-sm p-2 border rounded w-full"
                                  value={(step.params || {}).lookupColumn || ''}
                                  onChange={e => updateStep(step.id, { ...(step.params || {}), lookupColumn: e.target.value })}
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Match Column (Database)</label>
                                <input 
                                  type="text" 
                                  placeholder="e.g. ID" 
                                  className="text-sm p-2 border rounded w-full"
                                  value={(step.params || {}).databaseMatchColumn || ''}
                                  onChange={e => updateStep(step.id, { ...(step.params || {}), databaseMatchColumn: e.target.value })}
                                />
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">Return Column (Database)</label>
                                <input 
                                  type="text" 
                                  placeholder="e.g. Price" 
                                  className="text-sm p-2 border rounded w-full"
                                  value={(step.params || {}).databaseReturnColumn || ''}
                                  onChange={e => updateStep(step.id, { ...(step.params || {}), databaseReturnColumn: e.target.value })}
                                />
                              </div>
                              <div>
                                <label className="text-xs text-slate-500 block mb-1">New Column Name</label>
                                <input 
                                  type="text" 
                                  placeholder="e.g. Product Price" 
                                  className="text-sm p-2 border rounded w-full"
                                  value={(step.params || {}).newColumnName || ''}
                                  onChange={e => updateStep(step.id, { ...(step.params || {}), newColumnName: e.target.value })}
                                />
                              </div>
                            </div>
                            {databaseData.length === 0 && (
                              <p className="text-[10px] text-amber-600 bg-amber-50 p-1.5 rounded border border-amber-200">
                                Please upload a Database file on the left panel to use VLOOKUP.
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {steps.length === 0 && (
                    <div className="text-center p-4 text-sm text-slate-500 border border-dashed border-slate-300 rounded-lg">
                      No steps added yet.
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  <button onClick={() => addStep('RENAME_COLUMN')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Rename Col</button>
                  <button onClick={() => addStep('REMOVE_COLUMN')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Remove Col</button>
                  <button onClick={() => addStep('FILTER_ROW')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Filter</button>
                  <button onClick={() => addStep('SORT')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Sort</button>
                  <button onClick={() => addStep('ADD_COLUMN')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Add Col</button>
                  <button onClick={() => addStep('CALCULATE')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Calculate</button>
                  <button onClick={() => addStep('GROUP_BY')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Group By</button>
                  <button onClick={() => addStep('VLOOKUP')} className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-md font-medium text-slate-700 transition-colors">+ Vlookup</button>
                </div>
              </div>
            )}

            {activeMenu === 'ai' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <Wand2 className="w-5 h-5 text-slate-500" />
                  AI Auto-Gen
                </h2>
                <p className="text-sm text-slate-600 mb-4">Upload a "Before" and "After" Excel file to automatically generate the workflow steps.</p>
                
                <div className="grid grid-cols-1 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Before File (Bisa lebih dari 1)</label>
                    <label className={\`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer transition-colors \${beforeData.length > 0 ? 'border-emerald-400 bg-emerald-50 hover:bg-emerald-100' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}\`}>
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-2">
                        {isUploadingBefore ? (
                          <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-1"></div>
                        ) : beforeData.length > 0 ? (
                          <>
                            <FileSpreadsheet className="w-6 h-6 mb-1 text-emerald-500" />
                            <p className="text-xs text-emerald-600 font-medium">{beforeData.length} rows loaded</p>
                          </>
                        ) : (
                          <>
                            <UploadCloud className="w-6 h-6 mb-1 text-slate-400" />
                            <p className="text-xs text-slate-500">Upload Before Data</p>
                          </>
                        )}
                      </div>
                      <input type="file" multiple className="hidden" accept=".xlsx, .xls, .csv" onChange={handleBeforeUpload} disabled={isUploadingBefore} />
                    </label>
                    {beforeFiles.length > 0 && (
                      <div className="mt-2 space-y-1 max-h-20 overflow-y-auto pr-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                        {beforeFiles.map((file, idx) => (
                          <div key={idx} className="flex items-center gap-2 p-1.5 bg-slate-50 rounded border border-slate-100">
                            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                            <span className="text-[10px] text-slate-700 truncate" title={file.name}>{file.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">After File (Target)</label>
                    <label className={\`flex flex-col items-center justify-center w-full h-24 border-2 border-dashed rounded-lg cursor-pointer transition-colors \${afterData.length > 0 ? 'border-emerald-400 bg-emerald-50 hover:bg-emerald-100' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}\`}>
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-2">
                        {isUploadingAfter ? (
                          <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mb-1"></div>
                        ) : afterData.length > 0 ? (
                          <>
                            <FileSpreadsheet className="w-6 h-6 mb-1 text-emerald-500" />
                            <p className="text-xs text-emerald-600 font-medium">{afterData.length} rows loaded</p>
                          </>
                        ) : (
                          <>
                            <UploadCloud className="w-6 h-6 mb-1 text-slate-400" />
                            <p className="text-xs text-slate-500">Upload After Data</p>
                          </>
                        )}
                      </div>
                      <input type="file" className="hidden" accept=".xlsx, .xls, .csv" onChange={handleAfterUpload} disabled={isUploadingAfter} />
                    </label>
                    {afterFileObj && (
                      <div className="mt-2">
                        <div className="flex items-center gap-2 p-1.5 bg-slate-50 rounded border border-slate-100">
                          <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span className="text-[10px] text-slate-700 truncate" title={afterFileObj.name}>{afterFileObj.name}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <button 
                  onClick={generateAIWorkflow}
                  disabled={aiLoading || beforeData.length === 0 || afterData.length === 0 || isUploadingBefore || isUploadingAfter}
                  className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                >
                  {aiLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Analyzing Data...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4" />
                      Generate Workflow
                    </>
                  )}
                </button>

                {aiAnalysis && (
                  <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-emerald-800 flex items-center gap-2">
                        <Wand2 className="w-4 h-4" /> Hasil Analisis AI
                      </h3>
                      <button 
                        onClick={() => setAiAnalysis('')}
                        className="text-emerald-400 hover:text-emerald-600 transition-colors"
                        title="Clear analysis"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-emerald-700 leading-relaxed whitespace-pre-wrap italic">
                      {aiAnalysis}
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeMenu === 'io' && (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <FileJson className="w-5 h-5 text-slate-500" />
                  Import / Export
                </h2>
                <p className="text-sm text-slate-600 mb-4">Export your current workflow configuration to a JSON file, or import an existing one.</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={handleExportConfig}
                    disabled={steps.length === 0}
                    className="flex flex-col items-center justify-center p-4 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 transition-colors disabled:opacity-50"
                  >
                    <Download className="w-6 h-6 text-slate-500 mb-2" />
                    <span className="text-sm font-medium">Export Config</span>
                  </button>
                  
                  <label className="flex flex-col items-center justify-center p-4 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 transition-colors cursor-pointer">
                    <Upload className="w-6 h-6 text-slate-500 mb-2" />
                    <span className="text-sm font-medium">Import Config</span>
                    <input type="file" className="hidden" accept=".json" onChange={handleImportConfig} />
                  </label>
                </div>
              </div>
            )}

            {activeMenu === 'templates' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Save className="w-5 h-5 text-slate-500" />
                    Save Current Workflow
                  </h2>
                  <div className="flex flex-col gap-3">
                    <input 
                      type="text" 
                      placeholder="Template Name (e.g. Monthly Report)" 
                      className="w-full text-sm p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white"
                      value={templateName}
                      onChange={e => setTemplateName(e.target.value)}
                    />
                    <button 
                      onClick={saveTemplate}
                      disabled={!templateName || steps.length === 0 || isSaving}
                      className="w-full py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:bg-slate-400 transition-all flex items-center justify-center gap-2 font-medium shadow-sm"
                    >
                      {isSaving ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      {isSaving ? 'Saving...' : 'Save Template'}
                    </button>
                    {steps.length > 0 && !templateName && (
                      <p className="text-[10px] text-amber-600 font-medium animate-pulse">
                        * Enter a template name to save the current {steps.length} steps.
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                  <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-slate-500" />
                    Saved Templates
                  </h2>
                  <div className="space-y-4">
                    {templates.length === 0 ? (
                      <p className="text-sm text-slate-500 text-center py-2">No templates saved yet.</p>
                    ) : (
                      <div className="flex flex-col gap-3">
                        <div className="relative">
                          <select
                            className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none appearance-none cursor-pointer"
                            onChange={(e) => {
                              const selectedId = parseInt(e.target.value);
                              const template = templates.find(t => t.id === selectedId);
                              if (template) loadTemplate(template);
                            }}
                            defaultValue=""
                          >
                            <option value="" disabled>-- Select a Template to Load --</option>
                            {templates.map(template => (
                              <option key={template.id} value={template.id}>
                                {template.name}
                              </option>
                            ))}
                          </select>
                          <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => {
                              const selectEl = document.querySelector('select') as HTMLSelectElement;
                              const selectedId = parseInt(selectEl?.value);
                              if (selectedId) deleteTemplate(selectedId);
                            }}
                            className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete Selected
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Pane: Excel View (Always Visible) */}
          <div className="w-full lg:w-2/3 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[500px]">
            <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
              <h2 className="text-lg font-medium flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-slate-500" />
                Data Preview
              </h2>
              <div className="text-sm text-slate-500">
                {processedData.length} rows
              </div>
            </div>
            
            <div className="flex-1 overflow-auto p-0 relative">
              {isProcessing && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-lg font-semibold text-slate-800 animate-pulse">Memproses Data...</p>
                  <p className="text-sm text-slate-500 mt-2">Menerapkan langkah-langkah workflow</p>
                </div>
              )}
              {data.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 p-12">
                  <FileSpreadsheet className="w-16 h-16 mb-4 opacity-20" />
                  <p className="text-lg font-medium">No data to display</p>
                  <p className="text-sm mt-1">Upload an Excel file to see the preview here.</p>
                </div>
              ) : steps.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 p-12 bg-slate-50/50">
                  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center max-w-md">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Save className="w-8 h-8" />
                    </div>
                    <p className="text-lg font-semibold text-slate-800">Data Uploaded Successfully</p>
                    <p className="text-sm text-slate-500 mt-2 mb-6">
                      Your data is ready for processing. Please select a template or add steps manually to apply transformations and see the results.
                    </p>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs text-slate-400 justify-center">
                        <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                        <span>{data.length} rows loaded</span>
                        <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                        <span>{columns.length} columns detected</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-100 sticky top-0">
                      <tr>
                        {Object.keys(processedData[0] || {}).map((key, i) => (
                          <th key={i} className="px-4 py-3 font-semibold whitespace-nowrap border-b border-slate-200">{key}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {processedData.slice(0, 100).map((row, i) => (
                        <tr key={i} className="bg-white border-b border-slate-100 hover:bg-slate-50">
                          {Object.values(row).map((val: any, j) => (
                            <td key={j} className="px-4 py-2 whitespace-nowrap text-slate-600">
                              {val !== null && val !== undefined ? String(val) : ''}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {processedData.length > 100 && (
                    <div className="p-4 text-center text-sm text-slate-500 bg-slate-50 border-t border-slate-200">
                      Showing first 100 rows. Download to see all {processedData.length} rows.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );`;
  const newContent = content.substring(0, returnIndex) + newReturn + '\n}\n';
  fs.writeFileSync('src/App.tsx', newContent);
}
