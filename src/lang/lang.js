/*
 * Software License Agreement (MIT License)
 *
 * Author: Duke Fong <d@d-l.io>
 */

let trans_hk = {
    'Passwords': '密碼',
    'Open File': '文件導入',
    'Input Text': '字符導入',
    'Reload Page': '刷新頁面',
    'Clean All': '清除所有數據',

    'Plaintext': '明文',
    'Use password': '使用密碼',
    'Content': '內容',
    'Rendered': '渲染',
    'Source': '源碼',
    'Files': '文件',
    'Edit': '編輯',
    'Preview': '預覽',

    'Reply': '回覆',
    'Rich Text': '富文本',
    'Add File': '添加文件',
    'Save Resources Locally': '保存資源到本地',
    'Share URL': '分享鏈接',
    'Show URL': '顯示鏈接',
    'Share File': '分享文件',
    'Download File': '下載文件',

    'Password List': '密碼列表',
    'Add': '添加',
    'Cancel': '取消',
    'Password Select': '選擇密碼',

    'Set': '選擇',
    'Password': '密碼',
    'Insert': '插入',
    'Remove': '刪除',

    'Download Progress': '下載進度',
    'Received': '已接收',
    'Done!': '完成！',
    'Error': '出錯',

    'Download resource error, continue?\n(Please try browser plug-ins e.g. CORS Unblock.)': '下載資源出錯，繼續？\n（請嘗試瀏覽器插件例如 CORS Unblock.）',
    'Error: only support https': '錯誤：只支持 https',
    'The Base64 string is invalid': 'Base64 字符串無效',
    'File name, use date if empty': '文件名，留空使用日期',
    'Are you sure you want to clean all?': '是否確認清除所有數據？',
    'Clean all finished': '全部清除成功',
    'Please set password': '請設置密碼',
    'Please input text': '請輸入文字',
    'Sharing is not supported': '不支持分享',
    'Copy to clipboard successed': '成功複製到剪切板',
    'Copy to clipboard failed': '複製到剪切板失敗',
    'File sharing is not supported': '不支持的文件分享',
    'No password suitable, add new password:': '無匹配的密碼，增加新密碼：',
    'Input URL or Base64 string:': '請輸入 URL 或 Base64 字串：',
    'New password:': '新密碼：',
    'Invalid data format': '數據格式無效',
    'The URL is too long and may not work in some apps, it is recommended to download the file and share it': '鏈接過長，在部分應用中可能無法使用，建議下載文件分享',
    'Sharing failed': '分享失敗',
    'Encrypt': '加密',
    'Encrypting...': '加密中…',
    'Encrypted': '已加密',
    'The content will be converted, some formatting may be lost. Continue?': '內容將被轉換，部分格式可能丟失，繼續？',

    'OK': '好',
    'Switching APP to new version.': '切換 APP 至新版本'
};

// cat lang.js | cconv -f UTF8 -t UTF8-CN
let trans_cn = {
    'Passwords': '密码',
    'Open File': '文件导入',
    'Input Text': '字符导入',
    'Reload Page': '刷新页面',
    'Clean All': '清除所有数据',

    'Plaintext': '明文',
    'Use password': '使用密码',
    'Content': '内容',
    'Rendered': '渲染',
    'Source': '源码',
    'Files': '文件',
    'Edit': '编辑',
    'Preview': '预览',

    'Reply': '回覆',
    'Rich Text': '富文本',
    'Add File': '添加文件',
    'Save Resources Locally': '保存资源到本地',
    'Share URL': '分享链接',
    'Show URL': '显示链接',
    'Share File': '分享文件',
    'Download File': '下载文件',

    'Password List': '密码列表',
    'Add': '添加',
    'Cancel': '取消',
    'Password Select': '选择密码',

    'Set': '选择',
    'Password': '密码',
    'Insert': '插入',
    'Remove': '删除',

    'Download Progress': '下载进度',
    'Received': '已接收',
    'Done!': '完成！',
    'Error': '出错',

    'Download resource error, continue?\n(Please try browser plug-ins e.g. CORS Unblock.)': '下载资源出错，继续？\n（请尝试浏览器插件例如 CORS Unblock.）',
    'Error: only support https': '错误：只支持 https',
    'The Base64 string is invalid': 'Base64 字符串无效',
    'File name, use date if empty': '文件名，留空使用日期',
    'Are you sure you want to clean all?': '是否确认清除所有数据？',
    'Clean all finished': '全部清除成功',
    'Please set password': '请设置密码',
    'Please input text': '请输入文字',
    'Sharing is not supported': '不支持分享',
    'Copy to clipboard successed': '成功复制到剪切板',
    'Copy to clipboard failed': '复制到剪切板失败',
    'File sharing is not supported': '不支持的文件分享',
    'No password suitable, add new password:': '无匹配的密码，增加新密码：',
    'Input URL or Base64 string:': '请输入 URL 或 Base64 字串：',
    'New password:': '新密码：',
    'Invalid data format': '数据格式无效',
    'The URL is too long and may not work in some apps, it is recommended to download the file and share it': '链接过长，在部分应用中可能无法使用，建议下载文件分享',
    'Sharing failed': '分享失败',
    'Encrypt': '加密',
    'Encrypting...': '加密中…',
    'Encrypted': '已加密',
    'The content will be converted, some formatting may be lost. Continue?': '内容将被转换，部分格式可能丢失，继续？',

    'OK': '好',
    'Switching APP to new version.': '切换 APP 至新版本'
};


let lang = 'en';
if (navigator.language.startsWith('zh')) {
    lang = 'hk';
    if (navigator.language.includes('CN'))
        lang = 'cn';
}

function L(ori, mark=null) {
    if (lang == 'en')
        return ori;
    if (!mark)
        mark = ori;
    let ret = lang == 'hk' ? trans_hk[mark] : trans_cn[mark];
    return ret || ori;
}

export { L };
