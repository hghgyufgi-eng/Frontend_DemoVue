import axios from '@/api/axios'//导入axios模块

//直接获取所有记录
export const getDemos = () => axios.get('/api/Demo1/GetDemo1');      

/// 新增 API（不传 ID）
export function addDemo(data) {// 定义新增函数
  return axios({
    url: '/api/Demo1/PostDemo1',// 定义请求URL
    method: 'post',// 定义请求方法为POST
    data,
    headers: { 'Content-Type': 'application/json' },// 设置请求头
  });
}
export function editDemo(id, data) {
  // 移除 CreateAt（除非需要覆盖）
  const { CreateAt, ...requestData } = data;

  return axios({
    url: `/api/Demo1/UpdateDemo1`, // 不传递 ID
    method: 'put',
    data: requestData,
    headers: { 'Content-Type': 'application/json' },
  });
}
// 删除 API（需传 ID）
export function deleteDemo(id) {
  return axios({
    url: `/api/Demo1/DeleteDemo1/${id}`,  // 确保URL格式正确
    method: 'delete',
    headers: {'Content-Type': 'application/json'}
  });
}