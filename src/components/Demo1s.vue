<template>
  <div class="demo1s">
    <!-- 增删改查按钮区域 -->
    <div class="toolbar">
      <el-button type="info" @click="handleRefresh" class="action-button" round>查询</el-button>
      <el-button type="primary" @click="handleAdd" class="action-button" round>新增</el-button>
      <el-button type="success" @click="handleEdit(selectedRows[0])" :disabled="selectedRows.length !== 1"
        class="action-button" round>修改</el-button>
      <el-button type="danger" @click="handleDelete(selectedRows[0])" :disabled="selectedRows.length === 0"
        class="action-button" round>删除</el-button>
    </div>

    <!-- 数据展示区域 -->
    <div class="data-table">
      <el-table :data="pagedData" class="data-table-container" style="width: 100%" v-loading="loading" @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column prop="id" label="ID" width="180"></el-table-column>
        <el-table-column prop="name" label="名称" width="180"></el-table-column>
        <el-table-column prop="email" label="邮箱" width="180"></el-table-column>
        <el-table-column prop="age" label="年龄" width="180"></el-table-column>
        <el-table-column prop="createAt" label="创建时间" width="200">
          <template #default="scope">
            {{ formatDateTime(scope.row.createAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button size="small" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <!-- 新增/编辑弹窗 -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="500px" @close="handleDialogClose">
      <el-form :model="formData" ref="form" :rules="rules" label-width="80px">
        <el-form-item label="编号" prop="id" v-if="isEdit">
          <el-input v-model="formData.id" placeholder="请输入编号" disabled></el-input>
        </el-form-item>

        <el-form-item label="名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入名称"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="pasword" v-if="isAdd">
          <el-input v-model="formData.pasword" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input-number v-model="formData.age" :min="0" :max="150"></el-input-number>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="formData.email" placeholder="请输入邮箱以@mentechs.com结尾"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取 消</el-button>
          <el-button type="primary" @click="submitForm">确 定</el-button>
        </span>
      </template>
    </el-dialog>
    <!--分页显示控件-->
    <div class="data-table">

      <!-- 分页控件 -->
      <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage"
        :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper"
        :total="tableData.length" class="pagination">
      </el-pagination>
    </div>

  </div>
</template>

<script>
import { getDemos, addDemo, deleteDemo, editDemo } from "@/api/EFcoreDemo1";

export default {
  data() {
    return {
      currentPage: 1,  // 当前页码
      pageSize: 10,    // 每页条数
      tableData: [],      // 表格数据
      loading: false,     // 加载状态
      selectedRows: [],   // 选中行
      // 弹窗相关数据
      dialogVisible: false,
      dialogTitle: 'infos',
      formData: {
        id: null,
        name: '',
        pasword: '',
        age: 0,
        email: '',
        createAt: null
      },
      rules: {
        name: [
          { required: true, message: '请输入名称', trigger: 'blur' }
        ],
        pasword: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' }
        ],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' }
        ]
      },
      isEdit: false,
      isAdd: false
    };
  },
  computed: {
    pagedData() {
      const start = (this.currentPage - 1) * this.pageSize;
      const end = start + this.pageSize;
      const result = this.tableData.slice(start, end);

      console.log('[分页调试]', {
        总数据量: this.tableData.length,
        当前页码: this.currentPage,
        每页条数: this.pageSize,
        计算范围: `${start} 到 ${end}`,
        实际返回: result.length
      });

      return result;
    }
  },
  mounted() {
    this.loadData();
  },

  methods: {
    //查询实现方法
    async loadData() {
      this.loading = true;
      try {
        const response = await getDemos();
        this.tableData = response.data || response;
      } catch (error) {
        console.error('获取数据失败:', error);
        this.$message.error('获取数据失败');
      } finally {
        this.loading = false;
      }
    },

    //新增方法获取数据
    handleAdd() {
      this.dialogTitle = '新增数据';
      this.isEdit = false;
      this.isAdd = true;
      this.formData = {
        id: null,
        name: '',
        pasword: '',
        age: 0,
        email: '',
        createAt: null
      };
      this.dialogVisible = true;
    },

    //编辑方法获取数据
    handleEdit(row) {
      this.dialogTitle = '编辑数据';
      this.isEdit = true;
      this.isAdd = false;
      // 确保 formData 包含所有字段
      this.formData = { ...row, pasword: row.pasword || '' }; // 添加默认值防止 pasword 字段缺失
      this.dialogVisible = true;
    },

    //新增，编辑方法提交数据实现
    async submitForm() {
      this.$refs.form.validate(async (valid) => {
        if (valid) {
          try {
            const { createAt, ...submitData } = this.formData; // 移除 createAt
            if (this.isEdit) {
              await editDemo(submitData.id, submitData); // 确保传递 id 和其他字段
            } else {
              await addDemo(submitData);
            }
            this.$message.success('提交成功');
            this.dialogVisible = false;
            this.loadData();
          } catch (error) {
            console.error('提交失败:', error);
            this.$message.error(error.message || '提交失败，请检查数据格式或网络连接');
          }
        }
      });
    },

    //删除方法实现
    async handleDelete(row) {
      if (!row?.id) {
        this.$message.error('无效的数据');
        return;
      }

      try {
        await deleteDemo(row.id);
        this.$message.success('删除成功');
        this.loadData(); // 刷新数据
      } catch (error) {
        console.error('删除错误详情:', {
          id: row.id,
          error: error.message,
          stack: error.stack // 打印调用栈
        });

        this.$message.error(
          error.message.includes('Network Error')
            ? '网络连接失败'
            : error.message
        );
      }
    },
    handleSelectionChange(selection) {
      this.selectedRows = selection;
    },



    handleRefresh() {
      this.loadData();
    },

    handleDialogClose() {
      this.$refs.formRef?.resetFields();
    },

    formatDateTime(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toLocaleString('zh-CN');
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.currentPage = 1 // 重置到第一页
    },

    // 翻页
    handlePageChange(val) {
      this.currentPage = val
    },
    handleCurrentChange(val) {
      console.log('切换到页码:', val, '每页条数:', this.pageSize);
      this.currentPage = val;
    }
  }
};
</script>

<style scoped>
.demo1s {
  padding: 20px;

}

.toolbar {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
}

el-table { 
  .data-table-container { 
  background-image: url('../assets/main_table_background.png');
  background-size: cover;
  background-position: center;
  /* 调试用：添加明显边框 */
  border: 2px solid gold !important;
}
}
.action-button {
  border-radius: 20px;
  padding: 12px 20px;
  font-weight: bold;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.action-button:active {
  transform: translateY(0);
}

/* 深度选择器穿透 */
::v-deep .el-dialog {
  background-image: url('../assets/dialogBackground.png');
  background-size: cover;
  background-position: center;
  /* 调试用：添加明显边框 */
  border: 2px solid gold !important;
}



.pagination {
  margin-top: 20px;
  justify-content: flex-end;
}
</style>