<template>
  <div class="settings">
    <h2>系统设置</h2>
    <el-card class="password-card">
      <template #header>
        <div class="card-header">
          <span>修改密码</span>
        </div>
      </template>
      <el-form
        :model="passwordForm"
        :rules="passwordRules"
        ref="passwordFormRef"
        label-width="100px"
      >
        <el-form-item label="原密码" prop="oldPassword">
          <el-input 
            v-model="passwordForm.oldPassword" 
            type="password" 
            placeholder="请输入原密码"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item label="新密码" prop="newPassword">
          <el-input 
            v-model="passwordForm.newPassword" 
            type="password" 
            placeholder="请输入新密码"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input 
            v-model="passwordForm.confirmPassword" 
            type="password" 
            placeholder="请再次输入新密码"
            show-password
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitPasswordChange" :loading="loading">确认修改</el-button>
          <el-button @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
// 添加 axios 导入
import axios from 'axios';

export default {
  data() {
    // 确认密码验证规则
    const validateConfirmPassword = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请再次输入新密码'));
      } else if (value !== this.passwordForm.newPassword) {
        callback(new Error('两次输入的密码不一致'));
      } else {
        callback();
      }
    };

    return {
      // 添加 loading 状态
      loading: false,
      passwordForm: {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      passwordRules: {
        oldPassword: [
          { required: true, message: '请输入原密码', trigger: 'blur' }
        ],
        newPassword: [
          { required: true, message: '请输入新密码', trigger: 'blur' },
          { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入新密码', trigger: 'blur' },
          { validator: validateConfirmPassword, trigger: 'blur' }
        ]
      }
    };
  },
  methods: {
    submitPasswordChange() {
      this.$refs.passwordFormRef.validate((valid) => {
        if (valid) {
          // 设置加载状态
          this.loading = true;
          
          // 调用API修改密码
          axios.post('/api/user/change-password', {
            oldPassword: this.passwordForm.oldPassword,
            newPassword: this.passwordForm.newPassword
          })
          .then(response => {
            // 处理成功响应
            this.$message.success('密码修改成功');
            this.resetForm();
          })
          .catch(error => {
            // 处理错误响应
            if (error.response && error.response.data && error.response.data.message) {
              this.$message.error(error.response.data.message);
            } else {
              this.$message.error('密码修改失败，请稍后重试');
            }
          })
          .finally(() => {
            // 重置加载状态
            this.loading = false;
          });
        } else {
          console.log('表单验证失败');
          this.$message.error('请检查输入内容');
        }
      });
    },
    resetForm() {
      this.$refs.passwordFormRef.resetFields();
    }
  }
};
</script>

<style scoped>
.settings {
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.settings h2 {
  margin-bottom: 20px;
}

.password-card {
  max-width: 500px;
  width: 100%;
}

.card-header {
  font-weight: bold;
  font-size: 16px;
}
</style>